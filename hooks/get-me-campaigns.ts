import { useQuery } from "@tanstack/react-query";

export function useGetMeCampaigns() {
  return useQuery({
    queryKey: ["get-me-campaigns"],
    queryFn: async () => {
      const res = await fetch("/api/participant/user/me", { method: "GET" });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || err.message || "Failed to load campaigns");
      }
      return res.json();
    },
  });
}
