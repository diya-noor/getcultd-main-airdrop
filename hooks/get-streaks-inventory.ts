import { useQuery } from "@tanstack/react-query";
import type { ApiResponse, StreakInventoryResponse } from "@/app/types";

async function fetchStreaksInventory() {
  const url = new URL(`/api/streaks/inventory`, window.location.origin);

  const res = await fetch(url.toString(), { method: "GET" });

  if (!res.ok) {
    throw new Error(`Error fetching streaks inventory: ${res.status}`);
  }

  return res.json() as Promise<ApiResponse<StreakInventoryResponse>>;
}

export function useGetStreaksInventory(enabled = true) {
  return useQuery({
    queryKey: ["get-streaks-inventory"],
    queryFn: async () => fetchStreaksInventory(),
    enabled,
  });
}
