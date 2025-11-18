import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useAirdropModalStore } from "@/stores/airdrop-modal";
import { Dispatch, SetStateAction, useState } from "react";
import { useJoinCampaign } from "@/hooks/join-campaign";
import { useMe } from "@/hooks/get-me";
import { useAddParticipantEmail } from "@/hooks/add-participant-email";
import { useVerifyEmail } from "@/hooks/verify-email";
import { AlertCircle, Mail, CheckCircle } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import Link from "next/link";

interface CampaignJoinModalProps {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}

export function CampaignJoinModal({
  isOpen,
  setIsOpen,
}: CampaignJoinModalProps) {
  const { campaignId, campaignName } = useAirdropModalStore();
  const [email, setEmail] = useState("");
  const [verificationToken, setVerificationToken] = useState("");
  type Step = "email" | "verify" | "join";
  const [stepOverride, setStepOverride] = useState<Step | null>(null);

  const { data: userData, isLoading: isLoadingUser } = useMe();
  const joinCampaign = useJoinCampaign();
  const addEmail = useAddParticipantEmail();
  const verifyEmail = useVerifyEmail();

  const userEmail = userData?.data?.email;
  const isEmailVerified = userData?.data?.emailVerifiedOn;

  const derivedStep: Step = userEmail
    ? isEmailVerified
      ? "join"
      : "verify"
    : "email";
  const step: Step = stepOverride ?? derivedStep;

  const handleAddEmail = async () => {
    if (!email.trim()) return;
    try {
      await addEmail.mutateAsync(email);
      setStepOverride("verify");
    } catch {
      // Error handling is done in the hook
    }
  };

  const handleVerifyEmail = async () => {
    if (!verificationToken.trim()) return;
    try {
      await verifyEmail.mutateAsync(verificationToken);
      setStepOverride("join");
    } catch {
      // Error handling is done in the hook
    }
  };

  const handleJoinCampaign = async () => {
    if (campaignId && campaignName) {
      try {
        await joinCampaign.mutateAsync({
          campaignId,
          campaignName,
        });
        setIsOpen(false);
      } catch {
        // Error handling is done in the hook
      }
    }
  };

  const renderContent = () => {
    if (isLoadingUser) {
      return (
        <div className="flex items-center justify-center py-8">
          <Spinner className="h-6 w-6 text-[#9747ff]" />
        </div>
      );
    }

    switch (step) {
      case "email":
        return (
          <>
            <DialogDescription className="mt-3 text-left space-y-3">
              <div className="flex items-start gap-2 rounded-md bg-blue-50 p-3 text-blue-600">
                <Mail className="h-5 w-5 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium">Email Required</p>
                  <p>
                    Please add your email address to join campaigns and receive
                    important updates.
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email Address</label>
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full"
                />
              </div>
            </DialogDescription>
            <div className="flex justify-end gap-3 mt-4">
              <Button
                variant="ghost"
                onClick={() => setIsOpen(false)}
                className="font-medium"
              >
                Cancel
              </Button>
              <Button
                variant="purpleGradient"
                disabled={addEmail.isPending || !email.trim()}
                onClick={handleAddEmail}
              >
                {addEmail.isPending ? (
                  <>
                    <Spinner className="size-4 text-[#9747ff]" />
                    Sending...
                  </>
                ) : (
                  "Send Verification Email"
                )}
              </Button>
            </div>
            {addEmail.isError && (
              <div className="mt-3 flex items-start gap-2 rounded-md bg-red-50 p-3 text-red-600">
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                <p className="text-sm">{addEmail.error.message}</p>
              </div>
            )}
          </>
        );

      case "verify":
        return (
          <>
            <DialogDescription className="mt-3 text-left space-y-3">
              <div className="flex items-start gap-2 rounded-md bg-yellow-50 p-3 text-yellow-600">
                <Mail className="h-5 w-5 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium">Verify Your Email</p>
                  <p>
                    We&apos;ve sent a verification email to{" "}
                    <strong>{userEmail || email}</strong>. Please check your
                    inbox and enter the verification token below.
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Verification Token
                </label>
                <Input
                  type="text"
                  placeholder="Enter verification token from email"
                  value={verificationToken}
                  onChange={(e) => setVerificationToken(e.target.value)}
                  className="w-full"
                />
              </div>
            </DialogDescription>
            <div className="flex justify-end gap-3 mt-4">
              <Button
                variant="ghost"
                onClick={() => setIsOpen(false)}
                className="font-medium"
              >
                Cancel
              </Button>
              <Button
                variant="purpleGradient"
                disabled={verifyEmail.isPending || !verificationToken.trim()}
                onClick={handleVerifyEmail}
              >
                {verifyEmail.isPending ? (
                  <>
                    <Spinner className="size-4 text-[#9747ff]" />
                    Verifying...
                  </>
                ) : (
                  "Verify Email"
                )}
              </Button>
            </div>
            {verifyEmail.isError && (
              <div className="mt-3 flex items-start gap-2 rounded-md bg-red-50 p-3 text-red-600">
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                <p className="text-sm">{verifyEmail.error.message}</p>
              </div>
            )}
          </>
        );

      case "join":
        return (
          <>
            <DialogDescription className="mt-3 text-left space-y-2">
              <div className="flex items-start gap-2 rounded-md bg-green-50 p-3 text-green-600 mb-3">
                <CheckCircle className="h-5 w-5 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium">Email Verified</p>
                  <p>
                    Your email has been verified. You can now join the campaign!
                  </p>
                </div>
              </div>
              <p>By joining this AI campaign, you&apos;ll:</p>
              <ul className="list-disc pl-5 space-y-1 text-sm">
                <li>Allow automated posts to your X account</li>
                <li>Earn rewards based on your participation and engagement</li>
                <li>
                  Maintain complete control with the ability to exit the
                  campaign at any time by disconnecting your X account
                </li>
              </ul>
              <p className="text-sm text-muted-foreground mt-4">
                I understand and agree to the{" "}
                <Link
                  href="/terms"
                  target="_blank"
                  className="text-custom-purple hover:underline"
                >
                  Terms
                </Link>
                ,{" "}
                <Link
                  href="/privacy"
                  target="_blank"
                  className="text-custom-purple hover:underline"
                >
                  Privacy Policy
                </Link>
                , and{" "}
                <Link
                  href="/disclaimer"
                  target="_blank"
                  className="text-custom-purple hover:underline"
                >
                  Disclaimer
                </Link>
                .
              </p>
            </DialogDescription>
            <div className="flex justify-end gap-3 mt-4">
              <Button
                variant="ghost"
                onClick={() => setIsOpen(false)}
                className="font-medium"
              >
                Not Now
              </Button>
              <Button
                variant="purpleGradient"
                className="max-w-fit"
                disabled={joinCampaign.isPending}
                onClick={handleJoinCampaign}
              >
                {joinCampaign.isPending ? (
                  <>
                    <Spinner className="size-4 text-[#9747ff]" />
                    Joining...
                  </>
                ) : (
                  "Join Campaign"
                )}
              </Button>
            </div>
            {joinCampaign.isError && (
              <div className="mt-3 flex items-start gap-2 rounded-md bg-red-50 p-3 text-red-600">
                <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                <p className="text-sm">{joinCampaign.error.message}</p>
              </div>
            )}
          </>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        setIsOpen(open);
        if (!open) {
          setStepOverride(null);
        }
      }}
    >
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            {/* eslint-disable-next-line react/no-unescaped-entities */}
            Join "{campaignName}" Campaign
          </DialogTitle>
        </DialogHeader>

        {renderContent()}
      </DialogContent>
    </Dialog>
  );
}
