import { useQuery } from "@tanstack/react-query";
import type { LeaderboardQueryParams, LeaderboardResponse } from "@/app/types";

export function useGetLeaderboard(params?: LeaderboardQueryParams) {
  return useQuery<LeaderboardResponse>({
    queryKey: ["get-leaderboard", params],
    queryFn: async () => {
      const API_URL = process.env.NEXT_PUBLIC_API_URL;
      if (!API_URL) {
        throw new Error("API_URL is not defined");
      }
      const search = new URLSearchParams();
      if (params?.sort_by) search.append("sort_by", params.sort_by);
      if (params?.sort_order) search.append("sort_order", params.sort_order);
      if (typeof params?.page === "number")
        search.append("page", String(params.page));
      if (typeof params?.page_size === "number")
        search.append("pageSize", String(params.page_size));

      const res = await fetch(
        `${API_URL}/api/public-leaderboard?${search.toString()}`,
        {
          method: "GET",
        },
      );
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          err.error || err.message || "Failed to load leaderboard",
        );
      }
      const data: LeaderboardResponse = await res.json();
      return data;
    },
  });
}
