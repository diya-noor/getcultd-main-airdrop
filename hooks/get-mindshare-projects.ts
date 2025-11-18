import { useQuery } from "@tanstack/react-query";
import { ApiResponse, MindshareProjectsResponse } from "@/app/types";

interface UseGetMindshareProjectsParams {
  search?: string;
  offset?: number;
  limit?: number;
  timeWindow?: string;
}

export function useGetMindshareProjects(
  params?: UseGetMindshareProjectsParams,
) {
  const { search, offset, limit, timeWindow } = params || {};

  const queryParams = new URLSearchParams();
  if (search) queryParams.set("search", search);
  if (offset !== undefined) queryParams.set("offset", offset.toString());
  if (limit !== undefined) queryParams.set("limit", limit.toString());
  if (timeWindow) queryParams.set("timeWindow", timeWindow);

  const queryString = queryParams.toString();
  const url = `/api/mindshare/projects${queryString ? `?${queryString}` : ""}`;

  return useQuery<MindshareProjectsResponse>({
    queryKey: ["mindshare-projects", search, offset, limit, timeWindow],
    queryFn: async () => {
      const res = await fetch(url, {
        method: "GET",
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          err.error || err.message || "Failed to load mindshare projects",
        );
      }
      const response: ApiResponse<MindshareProjectsResponse> = await res.json();
      if (response.status === "error") {
        throw new Error(response.error || "Failed to load mindshare projects");
      }
      return response.data;
    },
  });
}
