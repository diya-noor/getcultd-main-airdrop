import { logout } from "@/actions/actions";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useMakeWithdrawRequest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["make-withdraw-request"],
    mutationFn: async (values: {
      tokensToWithdraw: number;
      campaignId: string;
    }) => {
      const res = await fetch(`/api/participant/request-token-withdraw`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (res.status === 401) {
        toast.error("User session expired");
        await logout();
      }

      if (!res.ok) {
        const errorRes = await res.json();
        throw new Error(errorRes.error || "Failed to withdraw");
      }

      return res.json();
    },
    onSuccess: () => {
      toast.success("Early withdrawal has been requested.");

      // Invalidate and refetch relevant queries
      queryClient.invalidateQueries({ queryKey: ["get-me-campaigns"] });
      queryClient.invalidateQueries({ queryKey: ["get-withdraw-requests"] });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
}
