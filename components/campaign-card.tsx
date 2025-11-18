"use client";

import Image from "next/image";
import Link from "next/link";
import { Campaign } from "@/app/types";
import { getCurrencyDisplay } from "@/lib/campaign";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Clock from "@/components/icons/clock";
import People from "@/components/icons/people";
import { Info } from "lucide-react";
import { ProfileAvatar } from "@/components/ui/profile-avatar";
import { useState, useEffect, useMemo, memo, useCallback } from "react";

interface CampaignCardProps {
  campaign: Campaign;
  isActive: boolean;
  isJoined: boolean;
  isEnded: boolean;
  buttonText: string;
  onCampaignClick: (campaign: Campaign) => void;
  formatDate: (date: Date) => string;
  getCampaignDates: (campaign: Campaign) => { startDate: Date; endDate: Date };
  getAvatarUrl: (handle: string) => string;
  isUpcoming?: boolean;
}

export const CampaignCard = memo(function CampaignCard({
  campaign,
  isActive,
  isJoined,
  isEnded,
  buttonText,
  onCampaignClick,
  formatDate,
  getCampaignDates,
  getAvatarUrl,
  isUpcoming = false,
}: CampaignCardProps) {
  const { startDate, endDate } = getCampaignDates(campaign);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Memoize click handler to prevent recreating on every render
  const handleClick = useCallback(() => {
    onCampaignClick(campaign);
  }, [onCampaignClick, campaign]);

  const renderBadge = useMemo(() => {
    const badgeContent = <Info className="w-3 h-3 ml-1" />;

    if (
      campaign.isPreTge === "true" &&
      campaign.tgeAnticipatedYear &&
      campaign.tgeAnticipatedMonth
    ) {
      const monthNames = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ];
      const tgeDate = `${monthNames[campaign.tgeAnticipatedMonth - 1]} ${campaign.tgeAnticipatedYear}`;

      const badge = (
        <Badge className="bg-linear-to-r from-[#9747FF] to-[#7B2FD9] border-0 text-white font-semibold cursor-pointer hover:opacity-90 transition-opacity">
          Pre-TGE {badgeContent}
        </Badge>
      );

      const content = (
        <div className="w-auto p-3 text-sm">
          <div className="font-semibold mb-1">Anticipated TGE</div>
          <div className="text-muted-foreground">{tgeDate}</div>
        </div>
      );

      if (isMobile) {
        return (
          <Popover>
            <PopoverTrigger asChild>{badge}</PopoverTrigger>
            <PopoverContent className="w-auto p-3 text-sm bg-[#1a1a1a] border-muted/30">
              <div className="font-semibold mb-1 text-white">
                Anticipated TGE
              </div>
              <div className="text-muted-foreground">{tgeDate}</div>
            </PopoverContent>
          </Popover>
        );
      }

      return (
        <Tooltip>
          <TooltipTrigger asChild>{badge}</TooltipTrigger>
          <TooltipContent className="border-muted/30 max-w-[200px]">
            {content}
          </TooltipContent>
        </Tooltip>
      );
    } else if (campaign.liveTokenNetwork && campaign.liveTokenAddress) {
      const badge = (
        <Badge className="bg-linear-to-r from-[#2DFFB5] to-[#1DD9A0] border-0 text-black font-semibold cursor-pointer hover:opacity-90 transition-opacity">
          Live Token {badgeContent}
        </Badge>
      );

      const content = (
        <div className="space-y-2 p-3">
          <div>
            <div className="font-semibold text-white">Network</div>
            <div className="text-muted-foreground">
              {campaign.liveTokenNetwork}
            </div>
          </div>
          <div>
            <div className="font-semibold text-white">Contract Address</div>
            <div className="text-muted-foreground font-mono text-xs break-all">
              {campaign.liveTokenAddress}
            </div>
          </div>
        </div>
      );

      if (isMobile) {
        return (
          <Popover>
            <PopoverTrigger asChild>{badge}</PopoverTrigger>
            <PopoverContent className="w-auto p-3 text-sm bg-[#1a1a1a] border-muted/30">
              {content}
            </PopoverContent>
          </Popover>
        );
      }

      return (
        <Tooltip>
          <TooltipTrigger asChild>{badge}</TooltipTrigger>
          <TooltipContent className="bg-[#1a1a1a] border-muted/30 max-w-[280px]">
            {content}
          </TooltipContent>
        </Tooltip>
      );
    }
    return null;
  }, [
    campaign.isPreTge,
    campaign.tgeAnticipatedYear,
    campaign.tgeAnticipatedMonth,
    campaign.liveTokenNetwork,
    campaign.liveTokenAddress,
    isMobile,
  ]);

  // Memoize campaign info section
  const campaignInfo = useMemo(
    () => (
      <div className="flex items-center gap-3 flex-1">
        <Link
          href={`https://x.com/${campaign.projectHandle}`}
          target="_blank"
          className="shrink-0"
        >
          <ProfileAvatar
            username={
              campaign.projectHandle.startsWith("@")
                ? campaign.projectHandle.slice(1)
                : campaign.projectHandle
            }
            size={48}
            className="rounded-full w-12 h-12"
          />
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <div className="text-lg font-bold text-white">{campaign.name}</div>
            {renderBadge}
          </div>
          <div className="flex flex-wrap items-center gap-2 mt-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <People />
              {campaign.participantCount}
            </div>
            {isJoined && (
              <Badge className="bg-green-500/10 text-green-400 border-green-500/20 hover:bg-green-500/20">
                ✓ {isActive ? "Joined" : "Participated"}
              </Badge>
            )}
          </div>
        </div>
      </div>
    ),
    [
      campaign.projectHandle,
      campaign.name,
      campaign.participantCount,
      renderBadge,
      isJoined,
      isActive,
    ],
  );

  // Memoize reward section
  const rewardSection = useMemo(
    () => (
      <div className="grid text-sm my-3 ms-14">
        <div>
          <div className="text-[#B5B1B1] text-xl">Daily Reward</div>
          <div className="text-[#46ffb6] text-2xl">
            <span className="font-normal">{campaign.dailyTokenRewardPool}</span>{" "}
            {getCurrencyDisplay(campaign.tokenTicker, campaign.rewardCurrency)}
          </div>
        </div>
      </div>
    ),
    [
      campaign.dailyTokenRewardPool,
      campaign.tokenTicker,
      campaign.rewardCurrency,
    ],
  );

  // Memoize action section
  const actionSection = useMemo(
    () => (
      <div className="flex flex-col-reverse sm:flex-row md:flex-col-reverse lg:flex-row justify-between gap-4">
        <Button
          variant="purpleGradient"
          className="w-fit"
          onClick={handleClick}
        >
          {isEnded
            ? "View Results"
            : isActive
              ? "Start Earning"
              : isJoined
                ? "View Campaign"
                : buttonText}
        </Button>
        <div className="flex flex-col">
          <div className="flex items-center gap-1">
            <Clock />
            <span className="text-sm font-medium">
              {isActive ? "Running" : isUpcoming ? "Upcoming" : "Ended"}
            </span>
          </div>
          <div className="text-xs text-muted-foreground ml-5">
            Start: {formatDate(startDate)} | End: {formatDate(endDate)}
          </div>
        </div>
      </div>
    ),
    [
      isEnded,
      isActive,
      isJoined,
      isUpcoming,
      buttonText,
      formatDate,
      startDate,
      endDate,
      handleClick,
    ],
  );

  return (
    <div className="p-4 border border-muted/30 rounded-lg bg-[rgba(255,255,255,0.03)] relative">
      {campaignInfo}
      {rewardSection}
      {actionSection}
    </div>
  );
});
