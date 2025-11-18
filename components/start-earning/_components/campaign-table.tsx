"use client";
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Campaign, CampaignSummary } from "@/app/types";
import { CampaignRow } from "./campaign-row";
import { EmptyState } from "./empty-state";

// Union type for both campaign formats
type CampaignData = Campaign | CampaignSummary;

interface CampaignTableProps {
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

export const CampaignTable = React.memo(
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
  }: CampaignTableProps) => {
    return (
      <div className="hidden md:block overflow-x-auto w-full">
        <Table className="dark text-white border-collapse min-w-full">
          <TableHeader>
            <TableRow className="z-10 relative rounded-t-[11px] bg-none text-center text-[#B5B1B1] font-normal text-sm">
              <TableHead>Project</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Daily Reward</TableHead>
              <TableHead>Allocated</TableHead>
              <TableHead className="text-right"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isError && (
              <TableRow>
                <TableCell colSpan={5} className="py-8">
                  <div className="text-center text-red-400">
                    Error: {error?.message}
                  </div>
                </TableCell>
              </TableRow>
            )}

            {isLoading && (
              <TableRow>
                <TableCell colSpan={5} className="py-8">
                  <EmptyState isLoading={true} />
                </TableCell>
              </TableRow>
            )}

            {!isLoading && !isError && campaigns.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="py-8">
                  <EmptyState searchTerm={searchTerm} />
                </TableCell>
              </TableRow>
            )}

            {!isLoading &&
              !isError &&
              campaigns.length > 0 &&
              campaigns.map((campaign: CampaignData) => (
                <CampaignRow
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
          </TableBody>
        </Table>
      </div>
    );
  },
);

CampaignTable.displayName = "CampaignTable";
