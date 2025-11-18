import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function useJoinCampaign() {
  const router = useRouter();
  return useMutation({
    mutationKey: ["join-campaign"],
    mutationFn: async (values: {
      campaignId: string;
      campaignName: string;
    }) => {
      const res = await fetch(`/api/participant`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ campaign: values.campaignId }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (
          typeof data?.error === "string" &&
          data.error.includes(
            "Participant is already associated with this campaign",
          )
        ) {
          router.push(`/campaigns/${values.campaignName}`);
          return;
        }
        toast.error(data.message || data.error || "Failed to join campaign");
        throw new Error(
          data.message || data.error || "Failed to join campaign",
        );
      }

      toast.success("Joined campaign successfully");
      router.push(`/campaigns/${values.campaignName}`);
    },
  });
}
