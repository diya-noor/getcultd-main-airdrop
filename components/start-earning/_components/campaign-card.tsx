"use client";
import React from "react";
import Image from "next/image";
import Clock from "@/components/icons/clock";
import People from "@/components/icons/people";
import { Campaign, CampaignSummary } from "@/app/types";
import { getCurrencyDisplay } from "@/lib/campaign";
import { CampaignActionButton } from "./campaign-action-button";
import Link from "next/link";

// Union type for both campaign formats
type CampaignData = Campaign | CampaignSummary;

interface CampaignCardProps {
  campaign: CampaignData | CampaignSummary;
  getCampaignDates: (campaign: CampaignData) => {
    startDate: Date;
    endDate: Date;
  };
  formatDate: (date: Date) => string;
  campaignStatus: (campaign: CampaignData) => string;
  getTimeDisplay: (campaign: CampaignData) => string;
  getAvatarUrl: (handle: string) => string;
  getButtonText: (campaign: CampaignData) => string;
  isEnded: (campaign: CampaignData) => boolean;
  isJoined: (campaign: CampaignData) => boolean;
  onCampaignClick: (campaign: CampaignData) => void;
}

export const CampaignCard = React.memo(
  ({
    campaign,
    getCampaignDates,
    formatDate,
    campaignStatus,
    getTimeDisplay,
    getAvatarUrl,
    getButtonText,
    isEnded,
    isJoined,
    onCampaignClick,
  }: CampaignCardProps) => {
    const { startDate, endDate } = getCampaignDates(campaign);
    const ended = isEnded(campaign);
    const joined = isJoined(campaign);

    return (
      <div className="mb-4 p-4 border border-muted/30 rounded-lg bg-[rgba(255,255,255,0.03)]">
        <div className="flex items-center gap-3 mb-3">
          <Link href={`x.com/${campaign.projectHandle}`} target="_blank">
            <Image
              src={getAvatarUrl(campaign.projectHandle)}
              alt={campaign.name}
              width={48}
              height={48}
              className="rounded-full"
              priority
            />
          </Link>
          <div className="flex-1">
            <div className="text-lg font-bold">{campaign.name}</div>
            <div className="flex flex-col gap-2 mt-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <People />
                {campaign.participantCount}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <Clock />
                  {getTimeDisplay(campaign)}
                </div>
                <div className="text-xs text-muted-foreground ml-5">
                  Start: {formatDate(startDate)} | End: {formatDate(endDate)}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm mb-3">
          <div>
            <div className="text-[#B5B1B1]">Status</div>
            <div className="font-bold">{campaignStatus(campaign)}</div>
          </div>
          <div>
            <div className="text-[#B5B1B1]">Daily Reward</div>
            <div>
              <span className="font-bold">{campaign.dailyTokenRewardPool}</span>{" "}
              {getCurrencyDisplay(
                campaign.tokenTicker,
                campaign.rewardCurrency,
              )}{" "}
            </div>
          </div>
          <div>
            <div className="text-[#B5B1B1]">Allocated</div>
            <div className="font-bold">
              {campaign.totalAllocated.toFixed(0) || 0}
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <CampaignActionButton
            campaign={campaign}
            isEnded={ended}
            isJoined={joined}
            buttonText={getButtonText(campaign)}
            onCampaignClick={() => onCampaignClick(campaign)}
          />
        </div>
      </div>
    );
  },
);

CampaignCard.displayName = "CampaignCard";
