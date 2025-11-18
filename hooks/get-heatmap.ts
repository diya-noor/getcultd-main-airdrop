import { useQuery } from "@tanstack/react-query";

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

type ApiResponse<T> = {
  status: "successful" | "failed" | string;
  error: string | null;
  data: T;
  metadata: Record<string, unknown>;
};

type SortOption = "score" | "week_delta" | "month_delta" | "points" | "actions";
type SortOrder = "asc" | "desc";

const fetchHeatmapPage = async (
  page: number,
  pageSize: number,
  sortBy: SortOption = "score",
  sortOrder: SortOrder = "desc",
) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  if (!API_URL) {
    throw new Error("API_URL is not defined");
  }

  const params = new URLSearchParams({
    page: page.toString(),
    pageSize: pageSize.toString(),
    sort_by: sortBy,
    sort_order: sortOrder,
  });

  return await fetch(`${API_URL}/api/heatmap/influence-scores?${params}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
};

const fetchHeatmapData = async (
  sortBy: SortOption = "score",
  sortOrder: SortOrder = "desc",
  limit: number = 20,
) => {
  const res = await fetchHeatmapPage(1, limit, sortBy, sortOrder);

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.error || errorData.message);
  }

  const data = await res.json();
  return data;
};

// Hook for default heatmap (highest scores)
export function useGetHeatmap() {
  return useQuery({
    queryKey: ["get-heatmap"],
    queryFn: async () => await fetchHeatmapData(),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
}

// Hook for gainers (weekly/monthly top gainers)
export function useGetGainers(period: "week" | "month") {
  const sortBy = period === "week" ? "week_delta" : "month_delta";
  return useQuery({
    queryKey: ["get-gainers", period],
    queryFn: async () => await fetchHeatmapData(sortBy, "desc"),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
}

// Hook for losers (weekly/monthly biggest losers)
export function useGetLosers(period: "week" | "month") {
  const sortBy = period === "week" ? "week_delta" : "month_delta";
  return useQuery({
    queryKey: ["get-losers", period],
    queryFn: async () => await fetchHeatmapData(sortBy, "asc"),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
}

// Fetch heatmap stats
const fetchHeatmapStats = async (): Promise<
  ApiResponse<HeatmapStatsPayload>
> => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  if (!API_URL) {
    throw new Error("API_URL is not defined");
  }

  const res = await fetch(`${API_URL}/api/public-leaderboard/stats`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.error || errorData.message);
  }

  return await res.json();
};

// Hook for heatmap stats
export function useGetHeatmapStats() {
  return useQuery({
    queryKey: ["get-heatmap-stats"],
    queryFn: fetchHeatmapStats,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
}

// Hook for heatmap with custom sorting
export function useGetHeatmapWithSorting(
  sortBy: SortOption = "score",
  limit: number = 20,
) {
  return useQuery({
    queryKey: ["get-heatmap-sorted", sortBy, limit],
    queryFn: async () => await fetchHeatmapData(sortBy, "desc", limit),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
}

// Export types for use in components
export type { SortOption, SortOrder };
