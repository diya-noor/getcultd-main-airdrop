import { useInfiniteQuery } from "@tanstack/react-query";

const ITEMS_PER_PAGE = 200;

async function fetchInfinityBoard(campaignId: string | undefined, page = 1) {
  const url = new URL(
    `/api/leaderboard/infinity-board/${campaignId || ""}`,
    window.location.origin,
  );
  url.searchParams.set("page", page.toString());
  url.searchParams.set("pageSize", ITEMS_PER_PAGE.toString());
  const res = await fetch(url.toString(), { method: "GET" });
  if (!res.ok) throw new Error(`Error: ${res.status}`);
  return res.json();
}

export function useGetInfinityBoard(campaignId?: string) {
  return useInfiniteQuery({
    queryKey: ["get-infinity-board", campaignId],
    queryFn: async ({ pageParam = 1 }) =>
      fetchInfinityBoard(campaignId, pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const pg = lastPage?.metadata?.pagination;
      if (!pg) return undefined;
      const totalPages = Math.ceil(pg.total / pg.pageSize);
      return pg.page >= totalPages ? undefined : pg.page + 1;
    },
  });
}
