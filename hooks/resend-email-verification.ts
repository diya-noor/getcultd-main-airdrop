import { logout } from "@/actions/actions";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

export function useResendEmailVerification() {
  return useMutation({
    mutationKey: ["resend-email-verification"],
    mutationFn: async () => {
      const res = await fetch(
        `/api/auth/resend-participant-verification-email`,
        {
          method: "POST",
        },
      );

      if (!res.ok) {
        if (res.status === 401) await logout();
        const errorData = await res.json().catch(() => ({}));
        throw new Error(
          errorData.error ||
            errorData.message ||
            "Failed to resend verification email",
        );
      }

      const data = await res.json();
      return data;
    },
    onSuccess: () => {
      toast.success("Verification email sent successfully!");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to resend verification email");
    },
  });
}
