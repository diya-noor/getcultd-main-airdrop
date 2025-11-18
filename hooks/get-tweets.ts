import { useQuery } from "@tanstack/react-query";
import { TweetsResponse } from "@/app/types";

interface UseGetTweetsParams {
  campaignId?: string;
  twitterUserId?: string;
  date?: string;
  isReply?: boolean;
  page?: number;
  pageSize?: number;
}

export function useGetTweets(params?: UseGetTweetsParams) {
  const { campaignId, twitterUserId, date, isReply, page, pageSize } =
    params || {};

  const queryParams = new URLSearchParams();
  if (campaignId) queryParams.set("campaign_id", campaignId);
  if (twitterUserId) queryParams.set("twitter_user_id", twitterUserId);
  if (date) queryParams.set("date", date);
  if (isReply !== undefined)
    queryParams.set("is_reply", isReply.toString());
  if (page !== undefined) queryParams.set("page", page.toString());
  if (pageSize !== undefined)
    queryParams.set("pageSize", pageSize.toString());

  const queryString = queryParams.toString();
  const url = `/api/tweets${queryString ? `?${queryString}` : ""}`;

  return useQuery<TweetsResponse>({
    queryKey: [
      "tweets",
      campaignId,
      twitterUserId,
      date,
      isReply,
      page,
      pageSize,
    ],
    queryFn: async () => {
      const res = await fetch(url, {
        method: "GET",
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || err.message || "Failed to load tweets");
      }
      const response: TweetsResponse = await res.json();
      if (response.status === "error") {
        throw new Error(response.error || "Failed to load tweets");
      }
      return response;
    },
    enabled: !!campaignId || !!twitterUserId,
  });
}
