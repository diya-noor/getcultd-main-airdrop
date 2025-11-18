"use client";

import { saveSession } from "@/actions/actions";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { connectTwitter } from "@/lib/api";
import { CheckCircle, AlertCircle } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useCallback } from "react";

export default function Authenticator({
  code,
  state,
}: {
  code: string;
  state: string;
}) {
  const [isConnecting, setIsConnecting] = useState(true);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(true);
  const router = useRouter();

  const handleConnection = useCallback(
    async (code: string, state: string) => {
      try {
        setIsConnecting(true);

        // Get stored referral code
        const { getStoredReferralCode, clearStoredReferralCode } = await import(
          "@/lib/referral-storage"
        );
        const referralCode = getStoredReferralCode();

        const { data } = await connectTwitter(
          code,
          state,
          referralCode || undefined,
        );

        if (data) {
          // Clear referral code after successful connection
          clearStoredReferralCode();

          // Save session without redirect
          await saveSession(data.accessToken, data.refreshToken);
          setIsSuccess(true);
          toast.success(
            "X account connected successfully! Redirecting to campaigns...",
            {
              duration: 3000,
            },
          );
          setTimeout(() => {
            router.push("/");
          }, 2000);
        } else {
          throw new Error("Failed to connect X account");
        }
      } catch (error) {
        // Handle the NEXT_REDIRECT error gracefully
        if (
          error &&
          typeof error === "object" &&
          "digest" in error &&
          typeof error.digest === "string" &&
          error.digest.includes("NEXT_REDIRECT")
        ) {
          // This is expected - the session was saved and we got a redirect
          // Clear referral code after successful connection
          const { clearStoredReferralCode } = await import(
            "@/lib/referral-storage"
          );
          clearStoredReferralCode();

          setIsSuccess(true);
          toast.success(
            "X account connected successfully! Redirecting to campaigns...",
            {
              duration: 3000,
            },
          );
          setTimeout(() => {
            router.push("/");
          }, 2000);
          return;
        }

        setIsError(true);
        const message =
          error instanceof Error
            ? error?.message
            : "Failed to connect X account";
        setErrorMessage(message);
        toast.error(message);
      } finally {
        setIsConnecting(false);
      }
    },
    [router],
  );

  useEffect(() => {
    handleConnection(code, state);
  }, [code, state, handleConnection]);

  const handleClose = () => {
    setIsModalOpen(false);
    router.push("/");
  };

  const handleRetry = () => {
    setIsError(false);
    setErrorMessage("");
    handleConnection(code, state);
  };

  const getModalContent = () => {
    if (isConnecting) {
      return {
        icon: <Spinner className="h-12 w-12 text-primary" />,
        title: "Connecting Your X Account",
        description: "Please wait while we connect your X (Twitter) account...",
        action: null,
      };
    }

    if (isSuccess) {
      return {
        icon: <CheckCircle className="h-12 w-12 text-green-500" />,
        title: "X Account Connected Successfully",
        description:
          "Your X account has been connected! Redirecting you to campaigns...",
        action: (
          <Button onClick={() => router.push("/")} variant="default">
            Go to Campaigns
          </Button>
        ),
      };
    }

    if (isError) {
      return {
        icon: <AlertCircle className="h-12 w-12 text-destructive" />,
        title: "Connection Failed",
        description:
          errorMessage || "Failed to connect your X account. Please try again.",
        action: (
          <div className="flex flex-col sm:flex-row gap-2">
            <Button onClick={handleRetry} variant="outline">
              Try Again
            </Button>
            <Button onClick={handleClose} variant="default">
              Go to Campaigns
            </Button>
          </div>
        ),
      };
    }

    return null;
  };

  const content = getModalContent();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Dialog open={isModalOpen} onOpenChange={() => {}}>
        <DialogContent
          className="sm:max-w-md border-border bg-card"
          onPointerDownOutside={(e) => e.preventDefault()}
        >
          <DialogTitle className="sr-only">Connect X Account</DialogTitle>
          <div className="flex flex-col items-center space-y-4 text-center p-6">
            {content?.icon}
            <div className="space-y-2">
              <h2 className="text-xl font-semibold text-foreground">
                {content?.title}
              </h2>
              <p className="text-muted-foreground">{content?.description}</p>
            </div>
            {content?.action}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
