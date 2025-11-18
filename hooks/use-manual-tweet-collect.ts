import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

export function useManualTweetCollect() {
  return useMutation({
    mutationKey: ["manual-tweet-collect"],
    mutationFn: async (values: { id?: string; url?: string }) => {
      const res = await fetch(`/api/tweets/manual-collect`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        toast.error(data.message || data.error || "Failed to submit tweet");
        throw new Error(data.message || data.error || "Failed to submit tweet");
      }

      toast.success("Tweet submitted successfully");
      return data;
    },
  });
}
