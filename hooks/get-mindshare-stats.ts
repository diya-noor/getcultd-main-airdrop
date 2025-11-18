import { useQuery } from "@tanstack/react-query";
import { ApiResponse, MindshareStatsResponse } from "@/app/types";

export function useGetMindshareStats(timeWindow?: string) {
  const queryParams = new URLSearchParams();
  if (timeWindow) queryParams.set("timeWindow", timeWindow);

  const queryString = queryParams.toString();
  const url = `/api/mindshare/stats${queryString ? `?${queryString}` : ""}`;

  return useQuery<MindshareStatsResponse>({
    queryKey: ["mindshare-stats", timeWindow],
    queryFn: async () => {
      const res = await fetch(url, {
        method: "GET",
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          err.error || err.message || "Failed to load mindshare stats",
        );
      }
      const response: ApiResponse<MindshareStatsResponse> = await res.json();
      if (response.status === "error") {
        throw new Error(response.error || "Failed to load mindshare stats");
      }
      return response.data;
    },
  });
}
