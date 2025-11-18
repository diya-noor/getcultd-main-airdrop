import { useQuery } from "@tanstack/react-query";

export function useGetLeaderboard(campaignId?: string) {
  return useQuery({
    queryKey: ["get-leaderboard", campaignId],
    queryFn: async () => {
      const path = `/api/leaderboard/${campaignId ?? ""}`;
      const res = await fetch(path, { method: "GET" });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          err.error || err.message || "Failed to load leaderboard",
        );
      }
      return res.json();
    },
  });
}
