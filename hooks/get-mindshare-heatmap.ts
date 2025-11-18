import { useQuery } from "@tanstack/react-query";
import { ApiResponse, MindshareHeatmapResponse } from "@/app/types";

interface UseGetMindshareHeatmapParams {
  timeWindow?: string;
}

export function useGetMindshareHeatmap(params?: UseGetMindshareHeatmapParams) {
  const { timeWindow } = params || {};

  const queryParams = new URLSearchParams();
  if (timeWindow) queryParams.set("timeWindow", timeWindow);

  const queryString = queryParams.toString();
  const url = `/api/mindshare/heatmap${queryString ? `?${queryString}` : ""}`;

  return useQuery<MindshareHeatmapResponse>({
    queryKey: ["mindshare-heatmap", timeWindow],
    queryFn: async () => {
      const res = await fetch(url, {
        method: "GET",
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          err.error || err.message || "Failed to load mindshare heatmap",
        );
      }
      const response: ApiResponse<MindshareHeatmapResponse> = await res.json();
      if (response.status === "error") {
        throw new Error(response.error || "Failed to load mindshare heatmap");
      }
      return response.data;
    },
  });
}
