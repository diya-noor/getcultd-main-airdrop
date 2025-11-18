"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Book, Gift, X, RotateCcw } from "lucide-react";
import { Info } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

import { logout } from "@/actions/actions";
import { Campaign, JoinedCampaigns } from "@/app/types";
import { cn } from "@/lib/utils";
import { useMyAccountStore } from "@/stores/my-account";

import { Button } from "./ui/button";
import { MyAccountHeader } from "./my-account/my-account-header";
import { MyRewards } from "./my-account/my-rewards";
import { MySocials } from "./my-account/my-socials";
import { MyWallet } from "./my-account/my-wallet";
import { LogoutButton } from "./my-account/logout-button";
import { MyReferrals } from "./my-account/my-referrals";
import { scrollbarStyles } from "./my-account/styles";
import { WithdrawModal } from "./modals/withdraw";
import { useGetMeCampaigns } from "@/hooks/get-me-campaigns";
import { useTourStore } from "@/stores/tour";
import { useDisconnect } from "wagmi";
import { usePathname } from "next/navigation";
import { ScrollArea } from "./ui/scroll-area";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";
import { Switch } from "./ui/switch";
import { useGetAIPreferences } from "@/hooks/get-ai-preferences";

export default function MyAccount() {
  const { isOpen, setIsOpen } = useMyAccountStore();
  const [openWithdrawModal, setOpenWithdrawModal] = useState(false);
  const [currentView, setCurrentView] = useState<"profile" | "referrals">(
    "profile",
  );
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(
    null,
  );
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { disconnect } = useDisconnect();
  const queryClient = useQueryClient();

  const myInfo = useQuery({
    queryKey: ["myInfo"],
    enabled: isOpen,
    queryFn: async () => {
      const res = await fetch(`/api/auth/me`, { method: "GET" });
      if (!res.ok) {
        if (res.status === 401) {
          toast.error("Session expired. Please login again.");
          setIsOpen(false);
          try {
            disconnect();
          } catch (error) {
            console.error("Failed to disconnect wallet:", error);
          }
          await logout();
        }
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || err.message || "Failed to load user");
      }
      return await res.json();
    },
  });

  const twitterUsername = myInfo.data?.data?.twitterUsername;

  const participantDataQuery = useGetMeCampaigns();
  const participantData: JoinedCampaigns[] =
    participantDataQuery.data?.data || [];

  const { setIsTourOpen } = useTourStore();

  const pathname = usePathname();

  const { query, mutation } = useGetAIPreferences();

  // Disable page scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Cleanup function to reset overflow when component unmounts
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await Promise.all([
        myInfo.refetch(),
        participantDataQuery.refetch(),
        query.refetch(),
      ]);
    } catch (error) {
      console.error("Failed to refresh data:", error);
    } finally {
      setIsRefreshing(false);
    }
  };

  // If not open, don't render the component at all
  if (!isOpen) return null;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: scrollbarStyles }} />
      <div className="fixed inset-0 z-50 overflow-hidden text-white">
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        ></div>

        <div
          className={cn(
            "fixed z-50 transition-all ease-in-out duration-300 w-full max-w-full sm:max-w-md h-full sm:h-[calc(100%-64px)] left-0 top-0 sm:left-8 sm:top-1/2 sm:-translate-y-1/2 sm:rounded-[22px] border-y sm:border border-white/20 hover:border-white/30",
          )}
        >
          <ScrollArea className="relative h-full max-w-screen w-full bg-black/40 sm:rounded-[22px] backdrop-blur-md flex flex-col">
            <div className="absolute inset-0 sm:rounded-[22px] bg-gradient-to-b from-[rgba(255,255,255,0.17)] to-transparent opacity-30 pointer-events-none"></div>

            {/* Action buttons - positioned outside scrollable area */}
            <div className="absolute top-4 right-4 z-50 flex gap-2">
              {/* Refresh button - only show on profile view */}
              {currentView === "profile" && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 sm:h-10 sm:w-10 border-2 border-white/20 rounded-full p-1.5 transition-all duration-200 hover:border-white/60 hover:bg-white/10 active:bg-white/20"
                  onClick={handleRefresh}
                  disabled={isRefreshing}
                  aria-label="Refresh account data"
                >
                  <RotateCcw
                    className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
                  />
                </Button>
              )}

              {/* Close button */}
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 sm:h-10 sm:w-10 border-2 border-white/20 rounded-full p-1.5 transition-all duration-200 hover:border-white/60 hover:bg-white/10 active:bg-white/20"
                onClick={() => setIsOpen(false)}
                aria-label="Close account panel"
              >
                <X className="h-full w-full" />
              </Button>
            </div>

            {/* Scrollable content */}
            <div className="p-4 sm:p-5 relative flex-1 w-full max-w-screen overflow-hidden">
              {currentView === "profile" ? (
                <>
                  <MyAccountHeader />
                  <MyRewards
                    isLoading={participantDataQuery.isLoading || isRefreshing}
                    participantData={participantData}
                    setIsOpen={setOpenWithdrawModal}
                    setSelectCampaign={setSelectedCampaign}
                  />
                  <Button
                    variant="outline"
                    size="lg"
                    className="rounded-full w-full mb-6 border-custom-purple/30 text-custom-purple hover:bg-custom-purple/10"
                    onClick={() => setCurrentView("referrals")}
                  >
                    <Gift className="h-4 w-4" />
                    Refer projects and users and earn $$$
                  </Button>
                  <div
                    className={cn(
                      pathname.startsWith("/campaigns/") ? "" : "hidden",
                    )}
                  >
                    <Button
                      variant="outline"
                      size="lg"
                      className="rounded-full w-full mb-4"
                      onClick={() => {
                        setIsTourOpen(true);
                        setIsOpen(false);
                      }}
                    >
                      <Book />
                      How-To guide
                    </Button>
                  </div>
                  <MySocials
                    twitterUsername={twitterUsername}
                    isLoading={myInfo.isLoading || isRefreshing}
                  />
                  <div className="p-4 bg-gray-900/50 rounded-xl mb-8 border border-white/5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Tooltip>
                          <TooltipTrigger asChild className="hidden md:flex">
                            <button className="flex items-center gap-2 text-sm font-medium">
                              <span>Smart Campaign Posting</span>
                              <Info className="h-3.5 w-3.5 text-gray-400" />
                            </button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="max-w-[240px]">
                              Enable AI to automatically create and post
                              engaging content for you in AI-powered campaigns
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="md:hidden">
                            Smart Campaign Posting
                          </span>
                          <Switch
                            checked={
                              query.data?.data?.participantAiPostingEnabled
                            }
                            disabled={
                              query.isPending ||
                              isRefreshing ||
                              mutation.isPending
                            }
                            onCheckedChange={async (checked) => {
                              // Store previous data for rollback
                              const previousData = query.data;

                              // Optimistic update - immediately update the cache
                              queryClient.setQueryData(
                                ["get-ai-preference"],
                                (old: unknown) => {
                                  const oldData = old as
                                    | {
                                        data?: {
                                          participantAiPostingEnabled?: boolean;
                                        };
                                      }
                                    | undefined;
                                  return {
                                    ...oldData,
                                    data: {
                                      ...oldData?.data,
                                      participantAiPostingEnabled: checked,
                                    },
                                  };
                                },
                              );

                              try {
                                await mutation.mutateAsync(checked);

                                // Show success message
                                if (checked) {
                                  toast.success(
                                    "Smart Campaign Posting enabled",
                                  );
                                } else {
                                  toast.success(
                                    "Smart Campaign Posting disabled",
                                  );
                                }
                              } catch (error) {
                                // Rollback on error
                                console.error(
                                  "Failed to update AI preferences:",
                                  error,
                                );
                                toast.error(
                                  "Failed to update setting. Please try again.",
                                );

                                // Restore previous data
                                queryClient.setQueryData(
                                  ["get-ai-preference"],
                                  previousData,
                                );
                              }
                            }}
                          />
                        </div>
                        <p className="text-xs text-gray-400 md:hidden">
                          Enable AI to automatically create and post engaging
                          content for you in AI-powered campaigns
                        </p>
                      </div>
                    </div>
                  </div>
                  <MyWallet />
                  <div className="flex flex-col gap-4 sm:gap-6 mt-auto mb-2">
                    <h4 className="text-base sm:text-lg font-bold">
                      Integrations
                    </h4>
                    <LogoutButton setIsOpen={setIsOpen} />
                  </div>
                </>
              ) : (
                <MyReferrals
                  onBackToProfile={() => setCurrentView("profile")}
                />
              )}
            </div>
          </ScrollArea>
        </div>
      </div>
      <WithdrawModal
        isOpen={openWithdrawModal}
        setIsOpenAction={setOpenWithdrawModal}
        participantData={participantData}
        campaign={selectedCampaign}
      />
    </>
  );
}
