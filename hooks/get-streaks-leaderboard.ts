import { useQuery } from "@tanstack/react-query";
import type { StreakLeaderboardResponse } from "@/app/types";

interface LeaderboardApiResponse {
  status: string;
  error: string | null;
  data: StreakLeaderboardResponse;
  metadata: null;
}

export function useGetStreaksLeaderboard(enabled: boolean = true) {
  return useQuery<LeaderboardApiResponse>({
    queryKey: ["get-streaks-leaderboard"],
    queryFn: async () => {
      const response = await fetch(`/api/streaks/leaderboard`, {
        method: "GET",
      });

      if (!response.ok) {
        throw new Error("Failed to fetch leaderboard");
      }

      return response.json();
    },
    enabled,
  });
}
