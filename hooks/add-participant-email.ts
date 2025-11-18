import { logout } from "@/actions/actions";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

export function useAddParticipantEmail() {
  return useMutation({
    mutationKey: ["add-participant-email"],
    mutationFn: async (email: string) => {
      const res = await fetch(`/api/auth/add-participant-email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        if (res.status === 401) await logout();
        const errorData = await res.json().catch(() => ({}));
        throw new Error(
          errorData.error || errorData.message || "Failed to add email",
        );
      }

      const data = await res.json();
      return data;
    },
    onSuccess: () => {
      toast.success("Verification email sent successfully!");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to send verification email");
    },
  });
}
