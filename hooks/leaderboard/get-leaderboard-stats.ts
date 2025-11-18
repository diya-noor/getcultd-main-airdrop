import { useQuery } from "@tanstack/react-query";
import type { ApiResponse } from "@/app/types";

type HeatmapStatsPayload = {
  totalGrinders: number;
  activeGrinders7d: number;
  activeGrinders30d: number;
  totalActions: number;
  totalActions7d: number;
  totalActions30d: number;
  totalViews: number;
  totalViews7d: number;
  totalViews30d: number;
};

export function useGetLeaderboardStats() {
  return useQuery<ApiResponse<HeatmapStatsPayload>>({
    queryKey: ["get-leaderboard-stats"],
    queryFn: async () => {
      const API_URL = process.env.NEXT_PUBLIC_API_URL;
      if (!API_URL) {
        throw new Error("API_URL is not defined");
      }

      const res = await fetch(`${API_URL}/api/public-leaderboard/stats`, {
        method: "GET",
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          err.error || err.message || "Failed to load leaderboard stats",
        );
      }
      const data: ApiResponse<HeatmapStatsPayload> = await res.json();
      return data;
    },
  });
}
