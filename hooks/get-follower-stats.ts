import { useQuery } from "@tanstack/react-query";

interface FollowerStat {
  twitterUserId: string;
  followersCount: number;
  influencersCount: number;
  projectsCount: number;
  ventureCapitalsCount: number;
  userProtected: boolean;
  lastUpdated: string;
}

interface FollowerStatsResponse {
  status: string;
  error?: string;
  data: {
    stats: FollowerStat[];
    missingUserIds: string[];
  };
  metadata: Record<string, unknown>;
}

export function useFollowerStats(userIds: string[]) {
  return useQuery<FollowerStatsResponse>({
    queryKey: ["follower-stats", userIds],
    queryFn: async () => {
      const userIdsParam = userIds.join(",");
      const res = await fetch(
        `/api/discover/user/search/follower-stats?user_ids=${encodeURIComponent(userIdsParam)}`,
        { method: "GET" },
      );
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          err.error || err.message || "Failed to load follower stats",
        );
      }
      return res.json();
    },
    enabled: userIds.length > 0,
  });
}
