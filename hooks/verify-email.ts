import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

const verifyEmail = async (token: string) => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  return await fetch(
    `${API_URL}/api/auth/verify-participant?token=${encodeURIComponent(token)}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
};

export function useVerifyEmail() {
  return useMutation({
    mutationKey: ["verify-email"],
    mutationFn: async (token: string) => {
      const res = await verifyEmail(token);

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(
          errorData.error || errorData.message || "Failed to verify email",
        );
      }

      const data = await res.json();
      return data;
    },
    onSuccess: () => {
      toast.success("Email verified successfully!");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to verify email");
    },
  });
}
