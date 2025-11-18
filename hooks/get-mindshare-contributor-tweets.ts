import { useQuery } from "@tanstack/react-query";
import { ApiResponse, MindshareContributorTweetsResponse } from "@/app/types";

interface UseGetMindshareContributorTweetsParams {
  offset?: number;
  limit?: number;
  timeWindow?: string;
}

export function useGetMindshareContributorTweets(
  twitterUserId: string,
  params?: UseGetMindshareContributorTweetsParams,
) {
  const { offset, limit, timeWindow } = params || {};

  const queryParams = new URLSearchParams();
  if (offset !== undefined) queryParams.set("offset", offset.toString());
  if (limit !== undefined) queryParams.set("limit", limit.toString());
  if (timeWindow) queryParams.set("timeWindow", timeWindow);

  const queryString = queryParams.toString();
  const url = `/api/mindshare/contributors/${twitterUserId}/tweets${
    queryString ? `?${queryString}` : ""
  }`;

  return useQuery<MindshareContributorTweetsResponse>({
    queryKey: [
      "mindshare-contributor-tweets",
      twitterUserId,
      offset,
      limit,
      timeWindow,
    ],
    queryFn: async () => {
      const res = await fetch(url, {
        method: "GET",
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          err.error || err.message || "Failed to load contributor tweets",
        );
      }
      const response: ApiResponse<MindshareContributorTweetsResponse> =
        await res.json();
      if (response.status === "error") {
        throw new Error(response.error || "Failed to load contributor tweets");
      }
      return response.data;
    },
    enabled: !!twitterUserId,
  });
}
