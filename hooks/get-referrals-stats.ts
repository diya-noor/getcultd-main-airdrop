import { useQuery } from "@tanstack/react-query";
import { ApiResponse, ReferralStatsResponseDto } from "@/app/types";

export function useGetReferralsStats() {
  return useQuery<ReferralStatsResponseDto>({
    queryKey: ["referrals-stats"],
    queryFn: async () => {
      const res = await fetch("/api/referrals/stats", { method: "GET" });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          err.error || err.message || "Failed to load referral stats",
        );
      }
      const response: ApiResponse<ReferralStatsResponseDto> = await res.json();
      if (response.status === "error") {
        throw new Error(response.error || "Failed to load referral stats");
      }
      return response.data;
    },
  });
}
