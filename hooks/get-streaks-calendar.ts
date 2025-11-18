import { useQuery } from "@tanstack/react-query";
import type { ApiResponse, StreaksCalendarResponse } from "@/app/types";

async function fetchStreaksCalendar(month: string) {
  const url = new URL(`/api/streaks/calendar`, window.location.origin);
  url.searchParams.set("month", month);

  const res = await fetch(url.toString(), { method: "GET" });

  if (!res.ok) {
    throw new Error(`Error fetching streaks calendar: ${res.status}`);
  }

  return res.json() as Promise<ApiResponse<StreaksCalendarResponse>>;
}

export function useGetStreaksCalendar(month?: string, enabled = true) {
  const today = new Date();
  const defaultMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
  const queryMonth = month || defaultMonth;

  return useQuery({
    queryKey: ["get-streaks-calendar", queryMonth],
    queryFn: async () => fetchStreaksCalendar(queryMonth),
    enabled,
  });
}
