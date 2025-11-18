import { useQuery } from "@tanstack/react-query";

export function useGetParticipant(participantId: string) {
  return useQuery({
    enabled: !!participantId,
    queryKey: ["get-participant", participantId],
    queryFn: async () => {
      const res = await fetch(`/api/participant/detail/${participantId}`, {
        method: "GET",
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(
          err.error || err.message || "Failed to load participant",
        );
      }
      return res.json();
    },
  });
}
