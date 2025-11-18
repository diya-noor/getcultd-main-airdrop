"use client";

import { DollarSign, Info, Clock } from "lucide-react";
import { useState } from "react";
import { Campaign, JoinedCampaigns, WithdrawRequest } from "@/app/types";
import { toast } from "sonner";
import { getCurrencyDisplay } from "@/lib/campaign";
import { useAccount } from "wagmi";
import { useWallet } from "@solana/wallet-adapter-react";
import { useGetWithdrawRequests } from "@/hooks/get-withdraw-requests";
import { useGetMeCampaigns } from "@/hooks/get-me-campaigns";
import { useGetInfinityBoard } from "@/hooks/get-infinity-board";
import { WithdrawModal } from "@/components/modals/withdraw";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import ClockIcon from "@/components/icons/clock";
import People from "@/components/icons/people";
import { useMe } from "@/hooks/get-me";
import { useEffect, useRef } from "react";
import { Skeleton } from "@/components/ui/skeleton";

function CampaignRewardCard({
  item,
  isFinished,
  myHandle,
  getAvatarUrl,
  formatDate,
  getCampaignDates,
  handleWithdraw,
  getPendingForCampaign,
}: {
  item: JoinedCampaigns;
  isFinished: boolean;
  myHandle: string | undefined;
  getAvatarUrl: (handle: string) => string;
  formatDate: (date: Date) => string;
  getCampaignDates: (campaign: Campaign) => { startDate: Date; endDate: Date };
  handleWithdraw: (campaign: Campaign) => void;
  getPendingForCampaign: (name: string) => number;
}) {
  const {
    data: leaderboardData,
    isLoading: isLoadingLeaderboard,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useGetInfinityBoard(item.campaign.id);

  const { startDate, endDate } = getCampaignDates(item.campaign);
  const pendingAmt = getPendingForCampaign(item.campaign.name);
  const isDisabled = pendingAmt > 0;

  // Flatten all pages into a single array
  const leaderboardEntries =
    leaderboardData?.pages.flatMap((page) => {
      // Handle both old and new API response structures
      return page.data.infiniteLeaderboard || page.data || [];
    }) || [];

  // Find user's rank - API now includes rank field directly
  const myEntry = leaderboardEntries.find(
    (entry: any) =>
      entry.twitterUsername?.toLowerCase() === myHandle ||
      entry.participant?.user?.twitterUsername?.toLowerCase() === myHandle,
  );

  const myRank = myEntry?.rank || null;

  // Auto-fetch pages until user is found
  const autoFetchAttemptsRef = useRef(0);
  const MAX_AUTO_FETCH_ATTEMPTS = 10;

  useEffect(() => {
    if (!myHandle) return;
    if (myRank) return; // already found
    if (!hasNextPage) return; // no more pages
    if (isFetchingNextPage) return; // wait for ongoing fetch
    if (autoFetchAttemptsRef.current >= MAX_AUTO_FETCH_ATTEMPTS) return; // safety cap

    autoFetchAttemptsRef.current += 1;
    fetchNextPage().catch(() => {});
  }, [myRank, myHandle, hasNextPage, isFetchingNextPage, fetchNextPage]);

  const rewardCard = (
    <div
      key={item.id}
      className="p-4 border border-muted/30 rounded-lg bg-[rgba(255,255,255,0.03)]"
    >
      <div className="flex items-center gap-3 mb-3">
        <Link
          href={`https://x.com/${item.campaign.projectHandle}`}
          target="_blank"
        >
          <Image
            src={getAvatarUrl(item.campaign.projectHandle)}
            alt={item.campaign.name}
            width={48}
            height={48}
            className="rounded-full"
            priority
          />
        </Link>
        <div className="flex-1">
          <div className="text-lg font-bold text-white">
            {item.campaign.name}
          </div>
          <div className="flex flex-col gap-2 mt-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <People />
              {item.campaign.participantCount}
            </div>
            <div className="text-green-400 text-xs">
              ✓ {isFinished ? "Participated" : "Joined"}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-sm my-3 ms-14">
        <div>
          <div className="text-[#B5B1B1] text-xl">My Rank</div>
          {isLoadingLeaderboard || (isFetchingNextPage && !myRank) ? (
            <Skeleton className="h-8 w-20 bg-muted/20" />
          ) : (
            <div className="text-white text-2xl font-semibold">
              #{myRank || "N/A"}
            </div>
          )}
        </div>
        <div>
          <div className="text-[#B5B1B1] text-xl">My Reward</div>
          <div
            className={`text-2xl ${isFinished ? "text-[#46ffb6]" : "text-yellow-400/80"}`}
          >
            <span className="font-normal">
              {item.availableTokensForWithdraw.toFixed(2)}
            </span>{" "}
            {getCurrencyDisplay(
              item.campaign.tokenTicker,
              item.campaign.rewardCurrency,
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col-reverse sm:flex-row md:flex-col-reverse lg:flex-row justify-between gap-4">
        <Button
          variant="purpleGradient"
          className="w-fit"
          onClick={
            isDisabled || !isFinished
              ? undefined
              : () => handleWithdraw(item.campaign)
          }
          disabled={isDisabled || !isFinished}
        >
          {isDisabled
            ? "Pending Approval"
            : isFinished
              ? "Claim Reward"
              : "Campaign Ongoing"}
        </Button>
        <div className="flex flex-col">
          <div className="flex items-center gap-1">
            <ClockIcon />
            {isFinished ? "Ended" : "Running"}
          </div>
          <div className="text-xs text-muted-foreground ml-5">
            Start: {formatDate(startDate)} | End: {formatDate(endDate)}
          </div>
        </div>
      </div>
    </div>
  );

  if (isDisabled) {
    return (
      <Tooltip key={item.id}>
        <TooltipTrigger asChild>{rewardCard}</TooltipTrigger>
        <TooltipContent side="top" className="max-w-xs">
          <p>
            You already have a pending withdrawal request for this campaign.
            Please wait for approval before requesting another withdrawal.
          </p>
        </TooltipContent>
      </Tooltip>
    );
  }

  if (!isFinished) {
    return (
      <Tooltip key={item.id}>
        <TooltipTrigger asChild>{rewardCard}</TooltipTrigger>
        <TooltipContent side="top" className="max-w-xs">
          <p>
            This campaign is still ongoing. Rewards will be available for
            withdrawal once the campaign finishes.
          </p>
        </TooltipContent>
      </Tooltip>
    );
  }

  return rewardCard;
}

export function MyRewardsTab() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectCampaign, setSelectCampaign] = useState<Campaign | null>(null);

  const { address } = useAccount();
  const { connected: solanaConnected } = useWallet();

  const participantDataQuery = useGetMeCampaigns();
  const { data } = useGetWithdrawRequests("pending");
  const { data: meData } = useMe();

  const isLoading = participantDataQuery.isLoading;
  const participantData: JoinedCampaigns[] =
    participantDataQuery.data?.data || [];
  const withdrawRequests: WithdrawRequest[] = data?.data || [];
  const myHandle = meData?.data?.twitterUsername?.toLowerCase();

  const getAvatarUrl = (handle: string) => {
    const cleanHandle = handle.startsWith("@") ? handle.slice(1) : handle;
    return `https://unavatar.io/x/${cleanHandle}`;
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  };

  const getCampaignDates = (campaign: Campaign) => {
    const startDate = new Date(campaign.startDate);
    const endDate = new Date(
      startDate.getTime() + campaign.durationDays * 24 * 60 * 60 * 1000,
    );
    return { startDate, endDate };
  };

  const handleWithdraw = (campaign: Campaign) => {
    const isCampaignOngoing = () => {
      const startDate = new Date(campaign.startDate);
      const endDate = new Date(
        startDate.getTime() + campaign.durationDays * 24 * 60 * 60 * 1000,
      );
      const now = new Date();

      return now < endDate;
    };

    if (!address || !solanaConnected) {
      toast.error("Please connect both ETH and Solana wallets first");
      return;
    }

    const campaignReward = participantData?.find(
      (it) => it.campaign.id === campaign.id,
    );

    if (!campaignReward) {
      toast.error("You have not joined this campaign");
      return;
    }

    const ongoing = isCampaignOngoing();

    if (ongoing) {
      toast.error(
        "Withdrawals are only available after the campaign finishes.",
      );
      return;
    }

    setSelectCampaign(campaign);
    setIsOpen(true);
  };

  const isFinished = (campaign: Campaign) => {
    const startDate = new Date(campaign.startDate);
    const endDate = new Date(
      startDate.getTime() + campaign.durationDays * 24 * 60 * 60 * 1000,
    );
    return new Date() >= endDate;
  };

  const getPendingForCampaign = (name: string) =>
    (withdrawRequests || [])
      .filter((wr) => wr.campaignName === name && wr.amount > 0)
      .reduce((sum, wr) => sum + wr.amount, 0);

  const finishedClaimables = (participantData || [])
    .filter((it) => isFinished(it.campaign))
    .filter((it) => it.availableTokensForWithdraw > 0);

  const ongoingRewards = (participantData || [])
    .filter((it) => !isFinished(it.campaign))
    .filter((it) => it.availableTokensForWithdraw > 0);

  return (
    <>
      <div className="flex flex-col gap-4 sm:gap-6 mb-6 sm:mb-10">
        <div className="flex items-center gap-2 sm:gap-3">
          <DollarSign className="h-5 w-5 sm:h-6 sm:w-6 text-custom-purple" />
          <h2 className="text-lg sm:text-xl font-bold">My Rewards</h2>
        </div>
        <div className="flex flex-col gap-3">
          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="p-4 border border-muted/30 rounded-lg bg-[rgba(255,255,255,0.03)]"
                >
                  <Skeleton className="h-48 bg-muted/20" />
                </div>
              ))}
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {finishedClaimables.map((item) => (
              <CampaignRewardCard
                key={item.id}
                item={item}
                isFinished={true}
                myHandle={myHandle}
                getAvatarUrl={getAvatarUrl}
                formatDate={formatDate}
                getCampaignDates={getCampaignDates}
                handleWithdraw={handleWithdraw}
                getPendingForCampaign={getPendingForCampaign}
              />
            ))}

            {ongoingRewards.map((item) => (
              <CampaignRewardCard
                key={item.id}
                item={item}
                isFinished={false}
                myHandle={myHandle}
                getAvatarUrl={getAvatarUrl}
                formatDate={formatDate}
                getCampaignDates={getCampaignDates}
                handleWithdraw={handleWithdraw}
                getPendingForCampaign={getPendingForCampaign}
              />
            ))}
          </div>

          {finishedClaimables.length === 0 && ongoingRewards.length === 0 && (
            <div className="text-center p-8 border-2 border-dashed border-gray-700/50 rounded-lg bg-gray-900/20">
              <DollarSign className="h-8 w-8 text-gray-600 mx-auto mb-2" />
              <p className="text-sm text-gray-400">No campaign rewards yet</p>
              <p className="text-xs text-gray-500 mt-1">
                Complete campaigns to earn rewards
              </p>
            </div>
          )}

          {withdrawRequests?.some((it) => it.amount > 0) && (
            <div className="flex flex-col gap-3 mt-6">
              <div>
                <h4 className="text-sm font-medium text-white/80">
                  Pending Withdrawals
                </h4>
                <p className="text-xs text-white/40 mt-0.5">
                  Awaiting approval from project admins
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {withdrawRequests
                  ?.filter((it) => it.amount > 0)
                  .map((item, index) => {
                    const campaign = participantData?.find(
                      (it) => it.campaign.name === item.campaignName,
                    );
                    return (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3.5 rounded-lg bg-white/[0.02] border border-white/[0.08] hover:border-white/[0.12] transition-colors"
                      >
                        <p className="truncate max-w-[60%] text-sm font-medium text-white/70">
                          {item.campaignName}
                        </p>
                        <p className="text-sm font-semibold text-white/60">
                          {item.amount.toFixed(2)}{" "}
                          <span className="text-xs font-normal text-white/40">
                            {getCurrencyDisplay(
                              campaign?.campaign.tokenTicker,
                              campaign?.campaign.rewardCurrency,
                            )}
                          </span>
                        </p>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}
        </div>
      </div>

      <WithdrawModal
        isOpen={isOpen}
        setIsOpenAction={setIsOpen}
        participantData={participantData}
        campaign={selectCampaign}
      />
    </>
  );
}
