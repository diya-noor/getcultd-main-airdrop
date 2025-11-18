import { useQuery } from "@tanstack/react-query";
import { ApiResponse, MindshareContributorDetailsResponse } from "@/app/types";

export function useGetMindshareContributorDetails(
  twitterUserId: string,
  timeWindow?: string,
) {
  const queryParams = new URLSearchParams();
  if (timeWindow) queryParams.set("timeWindow", timeWindow);

  const queryString = queryParams.toString();
  const url = `/api/mindshare/contributors/${twitterUserId}${
    queryString ? `?${queryString}` : ""
  }`;

  return useQuery<MindshareContributorDetailsResponse>({
    queryKey: ["mindshare-contributor-details", twitterUserId, timeWindow],
    queryFn: async () => {
      const res = await fetch(url, {
        method: "GET",
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          err.error || err.message || "Failed to load contributor details",
        );
      }
      const response: ApiResponse<MindshareContributorDetailsResponse> =
        await res.json();
      if (response.status === "error") {
        throw new Error(response.error || "Failed to load contributor details");
      }
      return response.data;
    },
    enabled: !!twitterUserId,
  });
}
