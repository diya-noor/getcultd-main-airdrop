"use client";
import React from "react";
import { Campaign, CampaignSummary } from "@/app/types";
import { CampaignCard } from "./campaign-card";
import { EmptyState } from "./empty-state";

// Union type for both campaign formats
type CampaignData = Campaign | CampaignSummary;

interface CampaignMobileViewProps {
  campaigns: CampaignData[];
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  searchTerm?: string;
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

export const CampaignMobileView = React.memo(
  ({
    campaigns,
    isLoading,
    isError,
    error,
    searchTerm,
    getCampaignDates,
    formatDate,
    campaignStatus,
    getTimeDisplay,
    getAvatarUrl,
    getButtonText,
    isEnded,
    isJoined,
    onCampaignClick,
  }: CampaignMobileViewProps) => {
    return (
      <div className="md:hidden w-full">
        {isLoading && <EmptyState isLoading={true} />}

        {isError && (
          <div className="p-4 text-center text-red-400">
            Error: {error?.message}
          </div>
        )}

        {!isLoading && !isError && campaigns.length === 0 && (
          <EmptyState searchTerm={searchTerm} />
        )}

        {!isLoading &&
          !isError &&
          campaigns.length > 0 &&
          campaigns.map((campaign: CampaignData) => (
            <CampaignCard
              key={campaign.uuid}
              campaign={campaign}
              getCampaignDates={getCampaignDates}
              formatDate={formatDate}
              campaignStatus={campaignStatus}
              getTimeDisplay={getTimeDisplay}
              getAvatarUrl={getAvatarUrl}
              getButtonText={getButtonText}
              isEnded={isEnded}
              isJoined={isJoined}
              onCampaignClick={onCampaignClick}
            />
          ))}
      </div>
    );
  },
);

CampaignMobileView.displayName = "CampaignMobileView";
