import { useQuery } from "@tanstack/react-query";
import { UltimatePoolStatsResponse } from "@/app/types";

export function useUltimatePoolStats(campaignId: string) {
  return useQuery<UltimatePoolStatsResponse>({
    queryKey: ["ultimate-pool-stats", campaignId],
    queryFn: async () => {
      const res = await fetch(
        `/api/v2/campaign/${campaignId}/ultimate-pool-stats`,
        { method: "GET" },
      );
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          err.error || err.message || "Failed to load ultimate pool stats",
        );
      }
      return res.json();
    },
    enabled: !!campaignId,
  });
}
