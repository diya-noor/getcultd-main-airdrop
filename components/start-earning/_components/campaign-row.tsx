"use client";
import React from "react";
import Image from "next/image";
import Clock from "@/components/icons/clock";
import People from "@/components/icons/people";
import { TableRow, TableCell } from "@/components/ui/table";
import { Campaign, CampaignSummary } from "@/app/types";
import { getCurrencyDisplay } from "@/lib/campaign";
import { CampaignActionButton } from "./campaign-action-button";
import Link from "next/link";

// Union type for both campaign formats
type CampaignData = Campaign | CampaignSummary;

interface CampaignRowProps {
  campaign: CampaignData;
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

export const CampaignRow = React.memo(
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
  }: CampaignRowProps) => {
    const { startDate, endDate } = getCampaignDates(campaign);
    const ended = isEnded(campaign);
    const joined = isJoined(campaign);

    const isCampaignSummary = (
      campaign: CampaignData,
    ): campaign is CampaignSummary => {
      return "profileImage" in campaign;
    };

    return (
      <TableRow key={campaign.uuid} className="bg-black">
        <TableCell className="font-medium py-6">
          <div className="flex items-center gap-3">
            <Link
              href={`https://x.com/${campaign.projectHandle}`}
              target="_blank"
            >
              <Image
                src={
                  isCampaignSummary(campaign)
                    ? campaign.profileImage
                    : getAvatarUrl(campaign.projectHandle)
                }
                alt={campaign.name}
                width={54}
                height={54}
                className="rounded-full"
                priority
              />
            </Link>
            <div className="flex flex-col gap-2">
              <div className="text-xl font-bold">{campaign.name}</div>
              <div className="flex gap-6 text-sm text-muted-foreground">
                <div className="flex gap-2">
                  <People />
                  {campaign.participantCount}
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex gap-2">
                    <Clock />
                    {getTimeDisplay(campaign)}
                  </div>
                  <div className="text-xs text-muted-foreground ml-6">
                    Start: {formatDate(startDate)} | End: {formatDate(endDate)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TableCell>
        <TableCell className="text-center">
          <span className="font-bold">{campaignStatus(campaign)}</span>
        </TableCell>
        <TableCell className="text-center">
          <span className="font-bold">{campaign.dailyTokenRewardPool}</span>{" "}
          {getCurrencyDisplay(
            campaign.tokenTicker,
            campaign.rewardCurrency,
          )}{" "}
        </TableCell>
        <TableCell className="text-center font-bold">
          {campaign.totalAllocated.toFixed(0) || 0}
        </TableCell>
        <TableCell className="text-right">
          <CampaignActionButton
            campaign={campaign}
            isEnded={ended}
            isJoined={joined}
            buttonText={getButtonText(campaign)}
            onCampaignClick={() => onCampaignClick(campaign)}
          />
        </TableCell>
      </TableRow>
    );
  },
);

CampaignRow.displayName = "CampaignRow";
