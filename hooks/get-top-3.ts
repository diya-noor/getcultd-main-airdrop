import { useQuery } from "@tanstack/react-query";

export function useGetTop3(campaignId?: string) {
  return useQuery({
    queryKey: ["get-top-3", campaignId],
    queryFn: async () => {
      const res = await fetch(
        `/api/leaderboard/top-three/${campaignId ?? ""}`,
        {
          method: "GET",
        },
      );
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || err.message || "Failed to load top 3");
      }
      return res.json();
    },
  });
}
