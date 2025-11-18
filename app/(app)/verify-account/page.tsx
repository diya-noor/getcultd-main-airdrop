"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useVerifyEmail } from "@/hooks/verify-email";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle, AlertCircle } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";

export default function VerifyAccountPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");
  const [isModalOpen, setIsModalOpen] = useState(true);

  const {
    mutate: verifyEmail,
    isPending,
    isSuccess,
    isError,
    error,
  } = useVerifyEmail();

  useEffect(() => {
    if (token) {
      verifyEmail(token);
    }
  }, [token, verifyEmail]);

  useEffect(() => {
    if (isSuccess) {
      toast.success(
        "Email verified successfully! Redirecting to campaigns...",
        {
          duration: 3000,
        },
      );
      setTimeout(() => {
        router.push("/");
      }, 2000);
    }
  }, [isSuccess, router]);

  useEffect(() => {
    if (isError) {
      toast.error(error?.message || "Failed to verify email");
    }
  }, [isError, error]);

  const handleClose = () => {
    setIsModalOpen(false);
    router.push("/");
  };

  const handleRetry = () => {
    if (token) {
      verifyEmail(token);
    }
  };

  const getModalContent = () => {
    if (!token) {
      return {
        icon: <AlertCircle className="h-12 w-12 text-destructive" />,
        title: "Invalid Verification Link",
        description:
          "The verification link is missing or invalid. Please check your email and try again.",
        action: (
          <Button onClick={handleClose} variant="default">
            Go to Campaigns
          </Button>
        ),
      };
    }

    if (isPending) {
      return {
        icon: <Spinner className="h-12 w-12 text-primary" />,
        title: "Verifying Your Email",
        description: "Please wait while we verify your email address...",
        action: null,
      };
    }

    if (isSuccess) {
      return {
        icon: <CheckCircle className="h-12 w-12 text-green-500" />,
        title: "Email Verified Successfully",
        description:
          "Your email has been verified! Redirecting you to campaigns...",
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
        title: "Verification Failed",
        description:
          error?.message ||
          "Failed to verify your email. The link may be expired or invalid.",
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
          <DialogTitle className="sr-only">Verify Your Account</DialogTitle>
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
