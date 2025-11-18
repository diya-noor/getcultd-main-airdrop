import { useQuery } from "@tanstack/react-query";
import { ApiResponse, ReferralRewardHistoryDto } from "@/app/types";

interface ReferralHistoryWithPagination {
  data: ReferralRewardHistoryDto[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
  };
}

export function useGetReferralsHistory(
  page: number = 1,
  pageSize: number = 20,
) {
  return useQuery<ReferralHistoryWithPagination>({
    queryKey: ["referrals-history", page, pageSize],
    queryFn: async () => {
      const url = `/api/referrals/history?page=${page}&pageSize=${pageSize}`;
      const res = await fetch(url, { method: "GET" });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          err.error || err.message || "Failed to load referral history",
        );
      }
      const response: ApiResponse<ReferralRewardHistoryDto[]> =
        await res.json();
      if (response.status === "error") {
        throw new Error(response.error || "Failed to load referral history");
      }

      const pagination = (response.metadata?.pagination as {
        page: number;
        pageSize: number;
        total: number;
      }) || { page, pageSize, total: 0 };

      return {
        data: response.data || [],
        pagination,
      };
    },
  });
}
