import { useMutation, useQueryClient } from "@tanstack/react-query";

interface WithdrawRequestData {
  rewardId: string;
  rewardType: "app_user" | "dapp_user";
}

export function useReferralsWithdraw() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: WithdrawRequestData) => {
      const res = await fetch("/api/referrals/request-withdraw", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          err.error || err.message || "Failed to request withdrawal",
        );
      }

      return res.json();
    },
    onSuccess: () => {
      // Invalidate related queries to refresh data
      queryClient.invalidateQueries({ queryKey: ["referrals-rewards"] });
      queryClient.invalidateQueries({ queryKey: ["referrals-stats"] });
      queryClient.invalidateQueries({ queryKey: ["referrals-history"] });
    },
  });
}
