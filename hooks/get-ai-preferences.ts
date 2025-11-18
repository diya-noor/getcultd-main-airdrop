import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useGetAIPreferences() {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["get-ai-preference"],
    queryFn: async () => {
      const res = await fetch(`/api/automation-preferences`, { method: "GET" });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          err.error || err.message || "Failed to load preferences",
        );
      }
      return await res.json();
    },
  });

  const mutation = useMutation({
    mutationKey: ["update-ai-preference"],
    mutationFn: async (preference: boolean) => {
      const res = await fetch(`/api/automation-preferences`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ participantAiPostingEnabled: preference }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          err.error || err.message || "Failed to update preferences",
        );
      }
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-ai-preference"] });
    },
  });

  return { query, mutation };
}
