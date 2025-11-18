import { useQuery } from "@tanstack/react-query";
import { ApiResponse, ReferralRewardsResponseDto } from "@/app/types";

export function useGetReferralsRewards() {
  return useQuery<ReferralRewardsResponseDto>({
    queryKey: ["referrals-rewards"],
    queryFn: async () => {
      const res = await fetch("/api/referrals/rewards", { method: "GET" });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          err.error || err.message || "Failed to load referral rewards",
        );
      }
      const response: ApiResponse<ReferralRewardsResponseDto> =
        await res.json();
      if (response.status === "error") {
        throw new Error(response.error || "Failed to load referral rewards");
      }
      return response.data;
    },
  });
}
