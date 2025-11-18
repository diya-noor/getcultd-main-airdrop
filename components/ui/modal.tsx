"use client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import "./scrollbar.css";

import { useAirdropModalStore } from "@/stores/airdrop-modal";
import { Button } from "./button";
import { Checkbox } from "./checkbox";
import Image from "next/image";
import { Input } from "./input";
import { getSession } from "@/actions/actions";
import { useEffect, useState } from "react";
import { SessionData } from "@/lib/session";
import { useJoinCampaign } from "@/hooks/join-campaign";
import { getXAuthURL } from "@/lib/api";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useMe } from "@/hooks/get-me";
import { useAddParticipantEmail } from "@/hooks/add-participant-email";
import { useResendEmailVerification } from "@/hooks/resend-email-verification";

export default function AirdropModal() {
  const { isOpen, setIsOpen, campaignId, campaignName } =
    useAirdropModalStore();
  const [session, setSession] = useState<SessionData | null>(null);
  const [email, setEmail] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [agreedToJoin, setAgreedToJoin] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;

    void getSession(true)
      .then((sessionData) => {
        if (cancelled) return;
        console.log("Session data received:", sessionData);
        setSession(sessionData as SessionData);
      })
      .catch((error) => {
        if (cancelled) return;
        console.error("Failed to get session:", error);
        setSession({ isLoggedIn: false, user: null });
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      // Reset session and terms agreement when closing
      setSession(null);
      setAgreedToTerms(false);
      setAgreedToJoin(false);
    }
  };

  const isLoadingSession = isOpen && session === null;
  const {
    data: userData,
    refetch: refetchUserData,
    isRefetching: isLoadingUserData,
  } = useMe();
  const { mutateAsync: joinCampaign } = useJoinCampaign();
  const { mutateAsync: addEmail, isPending: isAddingEmail } =
    useAddParticipantEmail();
  const { mutateAsync: resendVerification, isPending: isResending } =
    useResendEmailVerification();

  const userEmail = userData?.data?.email;
  const isEmailVerified = userData?.data?.isEmailVerified;

  const handleAddEmail = async () => {
    if (!email.trim()) {
      toast.error("Please enter a valid email address");
      return;
    }
    try {
      await addEmail(email);
      // Refetch user data to update the UI with the new email status
      await refetchUserData();
    } catch {
      // Error handling is done in the hook
    }
  };

  const handleResendVerification = async () => {
    try {
      await resendVerification();
    } catch {
      // Error handling is done in the hook
    }
  };

  // Removed effect-based session fetching to avoid setState in effects

  // Set email field to current user email when modal opens (for updating)
  // Avoid pre-filling email via effect; derive initial value in the input

  const router = useRouter();
  const onConnectX = async () => {
    const res = await getXAuthURL();

    if (res.error) {
      toast.error("Something went wrong");
      return;
    }

    const url = res.data.authorizationURL;
    router.push(url);
  };

  if (!isOpen) {
    return null;
  }
  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="rounded-[18px] max-h-[90vh] custom-scrollbar overflow-y-auto w-[90vw] max-w-[780px] py-6 sm:py-10 md:py-16 px-4 sm:px-10 md:px-32 gap-8 sm:gap-12 md:gap-20 border-none backdrop-blur-[1.5616px] bg-[rgba(34,34,34,0.94)] shadow-[inset_21.081px_71.052px_195.197px_rgba(151,71,255,0.1)]">
        <DialogHeader>
          <DialogTitle className="relative">
            <p className="text-xl sm:text-2xl md:text-4xl text-white font-bold text-center drop-shadow-[0px_3.426px_34.948px_#FFF]">
              {campaignId && campaignName ? (
                <>
                  Join <span className="text-[#2DFFB5]"> {campaignName}</span>{" "}
                  AirDrop
                </>
              ) : (
                "Connect Your Account"
              )}
            </p>
            <Image
              src="/assets/join-airdrop.png"
              alt="join-airdrop"
              width={1024}
              height={1024}
              className="absolute -bottom-1 scale-[0.7] sm:scale-[0.8] md:scale-95"
            />
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-6 sm:gap-8 md:gap-12 items-center justify-center">
          {/* Legal Disclaimer Text - Show before connecting */}
          {!isLoadingSession && !session?.isLoggedIn && (
            <div className="w-full flex flex-col gap-4">
              <label className="flex items-start gap-3 text-xs sm:text-sm text-muted-foreground cursor-pointer">
                <Checkbox
                  checked={agreedToTerms}
                  onCheckedChange={(checked) =>
                    setAgreedToTerms(checked === true)
                  }
                  className="mt-0.5 shrink-0"
                />
                <span>
                  I understand and agree to the{" "}
                  <a
                    href="/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#9844fc] hover:text-[#b366ff] underline"
                  >
                    Terms
                  </a>
                  ,{" "}
                  <a
                    href="/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#9844fc] hover:text-[#b366ff] underline"
                  >
                    Privacy Policy
                  </a>
                  , and{" "}
                  <a
                    href="/disclaimer"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#9844fc] hover:text-[#b366ff] underline"
                  >
                    Disclaimer
                  </a>
                  .
                </span>
              </label>
            </div>
          )}

          <div className="flex items-center justify-center w-full">
            {isLoadingSession ? (
              <Button
                disabled
                variant={"transparent"}
                className="w-full flex-1"
                size={"modal"}
              >
                Loading...
              </Button>
            ) : session?.isLoggedIn ? (
              <Button
                disabled
                variant={"transparent"}
                className="w-full flex-1"
                size={"modal"}
              >
                Connected X
              </Button>
            ) : (
              <Button
                variant={"transparent"}
                className="w-full flex-1"
                size={"modal"}
                onClick={onConnectX}
                disabled={!agreedToTerms}
              >
                Connect X
              </Button>
            )}
          </div>
          {/* Only show campaign-related content when campaign is provided */}
          {campaignId && campaignName && (
            <div className="flex flex-col gap-5 sm:gap-7 items-center justify-center w-full">
              <div className="flex flex-col items-center justify-center text-white">
                <h3 className="text-base sm:text-lg font-bold leading-7">
                  The Leaderboard is ready.
                </h3>
                <p className="text-base sm:text-lg leading-7">Are You?</p>
              </div>

              {/* Informational messages based on user state */}
              {!isLoadingSession && !session?.isLoggedIn && (
                <div className="w-full gap-2 flex items-center text-white justify-center pl-4 sm:pl-6 pr-4 sm:pr-6 py-3 sm:py-4 shadow-custom-inner border border-muted/30 rounded-full bg-[linear-gradient(90deg,rgba(255,255,255,0.03)_0%,rgba(206,206,206,0.05)_48.5%,rgba(153,153,153,0.06)_100%)]">
                  <div className="text-center flex-1">
                    <p className="text-sm font-medium mb-1">
                      🔗 Connect Required
                    </p>
                    <p className="text-xs opacity-70">
                      Connect your X (Twitter) account to start earning rewards
                    </p>
                  </div>
                </div>
              )}

              {!isLoadingSession && session?.isLoggedIn && !userEmail && (
                <div className="w-full gap-2 flex items-center text-white justify-center pl-4 sm:pl-6 pr-4 sm:pr-6 py-3 sm:py-4 shadow-custom-inner border border-muted/30 rounded-full bg-[linear-gradient(90deg,rgba(255,255,255,0.03)_0%,rgba(206,206,206,0.05)_48.5%,rgba(153,153,153,0.06)_100%)]">
                  <div className="text-center flex-1">
                    <p className="text-sm font-medium mb-1">
                      📧 Email Required
                    </p>
                    <p className="text-xs opacity-70">
                      Add your email address below to join campaigns
                    </p>
                  </div>
                </div>
              )}

              {!isLoadingSession &&
                session?.isLoggedIn &&
                userEmail &&
                !isEmailVerified && (
                  <div className="w-full flex flex-col gap-3">
                    <div className="w-full gap-2 flex items-center text-white justify-center pl-4 sm:pl-6 pr-4 sm:pr-6 py-3 sm:py-4 shadow-custom-inner border border-muted/30 rounded-full bg-[linear-gradient(90deg,rgba(255,255,255,0.03)_0%,rgba(206,206,206,0.05)_48.5%,rgba(153,153,153,0.06)_100%)]">
                      <div className="text-center flex-1">
                        <p className="text-sm font-medium mb-1">
                          ✉️ Verification Pending
                        </p>
                        <p className="text-xs opacity-70">
                          Check your inbox for {userEmail} or update your email
                          below
                        </p>
                      </div>
                    </div>
                    <div className="flex justify-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-xs text-white/70 hover:text-white underline"
                        onClick={handleResendVerification}
                        disabled={isResending}
                      >
                        {isResending
                          ? "Sending..."
                          : "Resend verification email"}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-xs text-white/70 hover:text-white underline"
                        onClick={() => refetchUserData()}
                        disabled={isLoadingUserData}
                      >
                        {isLoadingUserData
                          ? "Verifying..."
                          : "Already verified? Click here"}
                      </Button>
                    </div>
                  </div>
                )}

              {!isLoadingSession &&
                session?.isLoggedIn &&
                userEmail &&
                isEmailVerified && (
                  <div className="w-full gap-2 flex items-center text-white justify-center pl-4 sm:pl-6 pr-4 sm:pr-6 py-3 sm:py-4 shadow-custom-inner border border-muted/30 rounded-full bg-[linear-gradient(90deg,rgba(45,255,181,0.05)_0%,rgba(151,71,255,0.05)_48.5%,rgba(45,255,181,0.05)_100%)]">
                    <div className="text-center flex-1">
                      <p className="text-sm font-medium mb-1 text-[#2DFFB5]">
                        ✅ Ready to Join!
                      </p>
                      <p className="text-xs opacity-70">
                        Your account is verified and ready for campaigns
                      </p>
                    </div>
                  </div>
                )}
            </div>
          )}

          {campaignId &&
            campaignName &&
            !isLoadingSession &&
            session?.isLoggedIn &&
            (!userEmail || !isEmailVerified) && (
              <div className="z-10 relative w-full gap-2 flex items-center text-white justify-center pl-4 sm:pl-6 pr-16 sm:pr-24 py-3 sm:py-4 shadow-custom-inner border border-muted/30 rounded-full bg-[linear-gradient(90deg,rgba(255,255,255,0.03)_0%,rgba(206,206,206,0.05)_48.5%,rgba(153,153,153,0.06)_100%)]">
                <Input
                  className="p-0 pr-4 bg-none border-none outline-none focus-visible:ring-0 focus-visible:ring-offset-0 text-sm sm:text-base"
                  type="email"
                  placeholder={userEmail || "Enter your email address"}
                  value={email || (!isEmailVerified ? (userEmail ?? "") : "")}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Button
                  className="text-xs sm:text-sm font-light top-1/2 -translate-y-1/2 absolute right-2 sm:right-4 max-w-fit bg-[#404040]/50"
                  variant={"blackGradient"}
                  onClick={handleAddEmail}
                  disabled={isAddingEmail || !email.trim()}
                >
                  {isAddingEmail
                    ? "Adding..."
                    : userEmail
                      ? "Update Email"
                      : "Add Email"}
                </Button>
              </div>
            )}

          {/* Show agreement checkbox when ready to join */}
          {campaignId &&
            campaignName &&
            !isLoadingSession &&
            session?.isLoggedIn &&
            userEmail &&
            isEmailVerified && (
              <div className="w-full flex flex-col gap-4">
                <label className="flex items-start gap-3 text-xs sm:text-sm text-muted-foreground cursor-pointer">
                  <Checkbox
                    checked={agreedToJoin}
                    onCheckedChange={(checked) =>
                      setAgreedToJoin(checked === true)
                    }
                    className="mt-0.5 shrink-0"
                  />
                  <span>
                    I understand and agree to the{" "}
                    <a
                      href="/terms"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#9844fc] hover:text-[#b366ff] underline"
                    >
                      Terms
                    </a>
                    ,{" "}
                    <a
                      href="/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#9844fc] hover:text-[#b366ff] underline"
                    >
                      Privacy Policy
                    </a>
                    , and{" "}
                    <a
                      href="/disclaimer"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#9844fc] hover:text-[#b366ff] underline"
                    >
                      Disclaimer
                    </a>
                    .
                  </span>
                </label>
              </div>
            )}

          {/* Only show the main action button when in campaign mode */}
          {campaignId && campaignName && (
            <Button
              variant={"purpleGradient"}
              className="w-full justify-center text-center max-w-full h-auto text-sm sm:text-base"
              disabled={
                isLoadingSession ||
                !session?.isLoggedIn ||
                (session?.isLoggedIn && !userEmail) ||
                (session?.isLoggedIn && userEmail && !isEmailVerified) ||
                (session?.isLoggedIn &&
                  userEmail &&
                  isEmailVerified &&
                  !agreedToJoin)
              }
              onClick={async () => {
                if (session?.isLoggedIn && isOpen) {
                  await joinCampaign({ campaignId, campaignName });
                  setIsOpen(false);
                } else {
                  await onConnectX();
                  setIsOpen(false);
                  toast.success("You are now logged in. Please try again.");
                  return;
                }
              }}
            >
              {isLoadingSession
                ? "Loading..."
                : !session?.isLoggedIn
                  ? "Connect X to Join"
                  : "Join Now"}
            </Button>
          )}

          {/* For auth-only mode, just close the modal after connection */}
          {!campaignId && !campaignName && session?.isLoggedIn && (
            <Button
              variant={"purpleGradient"}
              className="w-full justify-center text-center max-w-full h-auto text-sm sm:text-base"
              onClick={() => {
                setIsOpen(false);
                toast.success("Successfully connected!");
              }}
            >
              Continue
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
