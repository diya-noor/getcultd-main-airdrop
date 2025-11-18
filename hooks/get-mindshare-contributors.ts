import { useQuery } from "@tanstack/react-query";
import { ApiResponse, MindshareContributorsResponse } from "@/app/types";

interface UseGetMindshareContributorsParams {
  projectId?: string;
  offset?: number;
  limit?: number;
  timeWindow?: string;
}

export function useGetMindshareContributors(
  params?: UseGetMindshareContributorsParams,
) {
  const { projectId, offset, limit, timeWindow } = params || {};

  const queryParams = new URLSearchParams();
  if (projectId) queryParams.set("projectId", projectId);
  if (offset !== undefined) queryParams.set("offset", offset.toString());
  if (limit !== undefined) queryParams.set("limit", limit.toString());
  if (timeWindow) queryParams.set("timeWindow", timeWindow);

  const queryString = queryParams.toString();
  const url = `/api/mindshare/contributors${
    queryString ? `?${queryString}` : ""
  }`;

  return useQuery<MindshareContributorsResponse>({
    queryKey: ["mindshare-contributors", projectId, offset, limit, timeWindow],
    queryFn: async () => {
      const res = await fetch(url, {
        method: "GET",
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          err.error || err.message || "Failed to load mindshare contributors",
        );
      }
      const response: ApiResponse<MindshareContributorsResponse> =
        await res.json();
      if (response.status === "error") {
        throw new Error(
          response.error || "Failed to load mindshare contributors",
        );
      }
      return response.data;
    },
  });
}
