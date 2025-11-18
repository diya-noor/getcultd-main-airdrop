import { useQuery } from "@tanstack/react-query";

export function useGetWithdrawRequests(status?: string) {
  return useQuery({
    queryKey: ["get-withdraw-requests", status],
    queryFn: async () => {
      const url = `/api/participant/my-withdrawal-requests?status=${encodeURIComponent(status || "")}`;
      const res = await fetch(url, { method: "GET" });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          err.error || err.message || "Failed to load withdrawals",
        );
      }
      return res.json();
    },
  });
}
