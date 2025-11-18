import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ApiResponse } from "@/app/types";

interface UseFreezerParams {
  useOnDate: string; // YYYY-MM-DD format
}

async function useFreezer({ useOnDate }: UseFreezerParams) {
  const url = new URL(`/api/streaks/freezers/use`, window.location.origin);

  const res = await fetch(url.toString(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ useOnDate }),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || `Error using freezer: ${res.status}`);
  }

  return res.json() as Promise<ApiResponse<Record<string, unknown>>>;
}

export function useUseFreezer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: useFreezer,
    onSuccess: () => {
      // Invalidate both streaks calendar and inventory queries to refresh the data
      queryClient.invalidateQueries({
        queryKey: ["get-streaks-calendar"],
      });
      queryClient.invalidateQueries({
        queryKey: ["get-streaks-inventory"],
      });
    },
  });
}
