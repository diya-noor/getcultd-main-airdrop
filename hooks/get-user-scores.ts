import { useQuery } from "@tanstack/react-query";

interface UserScore {
  username: string;
  user_id: string | null;
  score: number;
  scoreMonthDelta: number;
  scoreWeekDelta: number;
}

export function useUserScores(usernames: string[]) {
  return useQuery<UserScore[]>({
    queryKey: ["user-scores", usernames],
    queryFn: async () => {
      const usernamesParam = usernames.join(",");
      const res = await fetch(
        `/api/discover/user/search/scores?usernames=${encodeURIComponent(usernamesParam)}`,
        { method: "GET" },
      );
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          err.error || err.message || "Failed to load user scores",
        );
      }
      return res.json();
    },
    enabled: usernames.length > 0,
  });
}
