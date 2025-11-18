import { useQuery } from "@tanstack/react-query";
import type { ApiResponse, StreakMilestonesResponse } from "@/app/types";

async function fetchStreaksMilestones() {
  const url = new URL(`/api/streaks/milestones`, window.location.origin);

  const res = await fetch(url.toString(), { method: "GET" });

  if (!res.ok) {
    throw new Error(`Error fetching streak milestones: ${res.status}`);
  }

  return res.json() as Promise<ApiResponse<StreakMilestonesResponse>>;
}

export function useGetStreaksMilestones(enabled = true) {
  return useQuery({
    queryKey: ["get-streaks-milestones"],
    queryFn: async () => fetchStreaksMilestones(),
    enabled,
  });
}
