import { useMemo } from "react";
import { Campaign, CampaignSummary } from "@/app/types";

// Union type for both campaign formats
type CampaignData = Campaign | CampaignSummary;

export const useCampaignData = (
  searchTerm: string,
  page: number,
  pageSize: number,
  campaigns: CampaignData[],
  allCampaigns: CampaignData[],
) => {
  const filteredCampaigns = useMemo(() => {
    if (!searchTerm) return [];
    return allCampaigns.filter(
      (campaign) =>
        campaign.projectHandle
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        campaign.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [allCampaigns, searchTerm]);

  const campaignsToShow = searchTerm ? filteredCampaigns : campaigns;

  const sortedCampaigns = useMemo(() => {
    return [...campaignsToShow].sort((a, b) => {
      const dateA = new Date(a.startDate).getTime();
      const dateB = new Date(b.startDate).getTime();
      return dateB - dateA;
    });
  }, [campaignsToShow]);

  const searchPaginatedCampaigns = useMemo(() => {
    return searchTerm
      ? sortedCampaigns.slice((page - 1) * pageSize, page * pageSize)
      : sortedCampaigns;
  }, [searchTerm, sortedCampaigns, page, pageSize]);

  return {
    filteredCampaigns,
    campaignsToShow,
    sortedCampaigns,
    searchPaginatedCampaigns,
  };
};
