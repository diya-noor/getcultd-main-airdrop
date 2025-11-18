import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Campaign, CampaignSummary, JoinedCampaigns } from "@/app/types";
import { useMe } from "@/hooks/get-me";

// Union type for both campaign formats
type CampaignData = Campaign | CampaignSummary;

// Type guard to check if it's a CampaignSummary
const isCampaignSummary = (
  campaign: CampaignData,
): campaign is CampaignSummary => {
  return "status" in campaign && "endDate" in campaign;
};

export const useCampaignHelpers = (
  participantCampaigns: JoinedCampaigns[],
  setIsOpen: (open: boolean) => void,
  setCampaignId: (id: string) => void,
  setCampaignName: (name: string) => void,
) => {
  const router = useRouter();

  const getCampaignDates = useCallback((campaign: CampaignData) => {
    if (isCampaignSummary(campaign)) {
      // For CampaignSummary, use the provided endDate
      const startDate = new Date(campaign.startDate);
      const endDate = new Date(campaign.endDate);
      return { startDate, endDate };
    } else {
      // For Campaign, calculate endDate from startDate + durationDays
      const startDate = new Date(campaign.startDate);
      const endDate = new Date(startDate);
      endDate.setDate(startDate.getDate() + campaign.durationDays);
      return { startDate, endDate };
    }
  }, []);

  const formatDate = useCallback((date: Date) => {
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
  }, []);

  const campaignStatus = useCallback(
    (campaign: CampaignData) => {
      if (isCampaignSummary(campaign)) {
        // For CampaignSummary, use the provided status
        switch (campaign.status) {
          case "ended":
            return "Ended";
          case "running":
            return "Running";
          case "not_started":
            return "Not Started";
          case "upcoming":
            return "Upcoming";
          default:
            return "Unknown";
        }
      } else {
        // For Campaign, calculate status from dates
        const { startDate, endDate } = getCampaignDates(campaign);
        const today = new Date();

        if (today > endDate) return "Ended";
        if (today < startDate) return "Not Started";
        return "Running";
      }
    },
    [getCampaignDates],
  );

  const isEnded = useCallback(
    (campaign: CampaignData) => {
      if (isCampaignSummary(campaign)) {
        return campaign.status === "ended";
      } else {
        const { endDate } = getCampaignDates(campaign);
        return new Date() > endDate;
      }
    },
    [getCampaignDates],
  );

  const isJoined = useCallback(
    (campaign: CampaignData) => {
      return participantCampaigns.some(
        (participantCampaign: JoinedCampaigns) =>
          participantCampaign.campaign.id ===
          (isCampaignSummary(campaign) ? campaign.uuid : campaign.id),
      );
    },
    [participantCampaigns],
  );

  const getTimeDisplay = useCallback(
    (campaign: CampaignData) => {
      const campaignSummary = isCampaignSummary(campaign);

      let daysRemaining = 0;

      if (campaignSummary) {
        const startDate = new Date(campaign.startDate);
        const endDate = new Date(campaign.endDate);
        daysRemaining = Math.ceil(
          (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24),
        );
      } else {
        const { startDate, endDate } = getCampaignDates(campaign);
        daysRemaining = Math.ceil(
          (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24),
        );
      }

      return isEnded(campaign) ? `Ended` : `${daysRemaining} Days Remaining`;
    },
    [isEnded, getCampaignDates],
  );

  const getAvatarUrl = useCallback((handle: string) => {
    const cleanHandle = handle.startsWith("@") ? handle.slice(1) : handle;
    return `https://unavatar.io/x/${cleanHandle}?fallback=false`;
  }, []);

  const getButtonText = useCallback(
    (campaign: CampaignData) => {
      if (isEnded(campaign)) return "View";
      return isJoined(campaign) ? "Open" : "Join";
    },
    [isEnded, isJoined],
  );

  const { data: userData, isLoading: isUserLoading } = useMe();
  const isLoggedIn = !isUserLoading && userData && !userData.error;

  const handleCampaignClick = useCallback(
    (campaign: CampaignData) => {
      // If the campaign is ended or user has joined, check if they're logged in
      if (isEnded(campaign) || isJoined(campaign)) {
        if (!isLoggedIn) {
          // User is not logged in, show toast message
          toast.error("Please log in to view this campaign");
          return;
        }
        // User is logged in, proceed to campaign page
        router.push(`/campaigns/${campaign.name}`);
        return;
      }

      setCampaignId(isCampaignSummary(campaign) ? campaign.uuid : campaign.id);
      setCampaignName(campaign.name);
      setIsOpen(true);
    },
    [
      isEnded,
      isJoined,
      isLoggedIn,
      router,
      setCampaignId,
      setCampaignName,
      setIsOpen,
    ],
  );

  return {
    getCampaignDates,
    formatDate,
    campaignStatus,
    isEnded,
    isJoined,
    getTimeDisplay,
    getAvatarUrl,
    getButtonText,
    handleCampaignClick,
  };
};
