import { useQuery } from "@tanstack/react-query";
import { ApiResponse, MyReferralCodeResponseDto } from "@/app/types";

export function useGetReferralsCode() {
  return useQuery<MyReferralCodeResponseDto>({
    queryKey: ["referrals-code"],
    queryFn: async () => {
      const res = await fetch("/api/referrals/my-code", { method: "GET" });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          err.error || err.message || "Failed to load referral code",
        );
      }
      const response: ApiResponse<MyReferralCodeResponseDto> = await res.json();
      if (response.status === "error") {
        throw new Error(response.error || "Failed to load referral code");
      }
      return response.data;
    },
  });
}
