"use client";

import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { getCampaigns } from "@/lib/api";
import { Campaign, CampaignSummary, JoinedCampaigns } from "@/app/types";
import { Sparkles, Trophy } from "lucide-react";
import { CampaignCard } from "@/components/campaign-card";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty";
import { CampaignCardSkeleton } from "@/components/campaigns/campaign-card-skeleton";
import { ErrorCard } from "@/components/campaigns/error-card";
import { CampaignPagination } from "@/components/campaigns/campaign-pagination";

// Import hooks and stores for authentication and campaign functionality
import { useMe } from "@/hooks/get-me";
import { useGetMeCampaigns } from "@/hooks/get-me-campaigns";
import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { useAirdropModalStore } from "@/stores/airdrop-modal";

type CampaignData = Campaign | CampaignSummary;

const isCampaignSummary = (
  campaign: CampaignData,
): campaign is CampaignSummary => {
  return "status" in campaign && "endDate" in campaign;
};

export function CampaignsPageClient() {
  const [activePage, setActivePage] = useState(1);
  const [upcomingPage, setUpcomingPage] = useState(1);
  const [finishedPage, setFinishedPage] = useState(1);
  const pageSize = 10;

  const runningCampaignsQuery = useQuery({
    queryKey: ["running-campaigns", activePage],
    queryFn: () => getCampaigns(activePage, pageSize, "running"),
  });

  const upcomingCampaignsQuery = useQuery({
    queryKey: ["upcoming-campaigns", upcomingPage],
    queryFn: () => getCampaigns(upcomingPage, pageSize, "upcoming"),
  });

  const completedCampaignsQuery = useQuery({
    queryKey: ["completed-campaigns", finishedPage],
    queryFn: () => getCampaigns(finishedPage, pageSize, "ended"),
  });

  // Authentication and campaign participation hooks
  const { data: userData, isLoading: isUserLoading } = useMe();
  const { data: meCampaigns } = useGetMeCampaigns();

  const router = useRouter();

  const isLoggedIn = !isUserLoading && userData && !userData.error;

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

  const getAvatarUrl = useCallback((handle: string) => {
    const cleanHandle = handle.startsWith("@") ? handle.slice(1) : handle;
    return `https://unavatar.io/x/${cleanHandle}?fallback=false`;
  }, []);
  const isEnded = useCallback((campaign: CampaignData) => {
    // Helper functions for campaign display
    const getCampaignDates = (campaign: Campaign) => {
      const startDate = new Date(campaign.startDate);
      const endDate = new Date(startDate);
      endDate.setDate(startDate.getDate() + campaign.durationDays);
      return { startDate, endDate };
    };

    if (isCampaignSummary(campaign)) {
      return campaign.status === "ended";
    } else {
      const { endDate } = getCampaignDates(campaign);
      return new Date() > endDate;
    }
  }, []);

  const isJoined = useCallback(
    (campaign: CampaignData) => {
      const participantCampaigns = meCampaigns?.data || [];

      return participantCampaigns.some(
        (participantCampaign: JoinedCampaigns) =>
          participantCampaign.campaign.id ===
          (isCampaignSummary(campaign) ? campaign.uuid : campaign.id),
      );
    },
    [meCampaigns?.data],
  );

  const { setIsOpen, setCampaignId, setCampaignName } = useAirdropModalStore();

  // Custom click handler for campaigns based on user authentication and participation
  const handleCampaignClick = useCallback(
    (campaign: Campaign) => {
      // If the campaign is ended or user has joined, check if they're logged in
      if (isEnded(campaign) || isJoined(campaign)) {
        if (!isLoggedIn) {
          // User is not logged in, show toast message
          setCampaignId(
            isCampaignSummary(campaign) ? campaign.uuid : campaign.id,
          );
          setCampaignName(campaign.name);
          setIsOpen(true);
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

  return (
    <div className="relative px-4 w-full pb-12 container mx-auto flex flex-col items-center justify-center bg-contain bg-no-repeat bg-center gap-6 sm:gap-8 md:gap-12">
      <main>
        <div className="w-full relative mt-4 sm:mt-6 z-10">
          <p className="text-white text-center text-2xl sm:text-3xl md:text-4xl font-bold leading-[130%]">
            Join the <span className="text-custom-purple">DAILY GRIND</span>:
            post on X, earn scores, climb the leaderboard, and compete for{" "}
            <span className="text-[#2cffb5]">rewards</span> from top Web3
            projects!
          </p>
        </div>

        {/* Active */}
        <h2 className="text-white text-2xl sm:text-3xl md:text-5xl font-bold leading-[130%] mt-14">
          Active
        </h2>

        {runningCampaignsQuery.isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mt-4">
            {[...Array(4)].map((_, i) => (
              <CampaignCardSkeleton key={i} />
            ))}
          </div>
        ) : runningCampaignsQuery.isError ? (
          <div className="mt-4">
            <ErrorCard
              message="Failed to load active campaigns"
              onRetry={() => runningCampaignsQuery.refetch()}
            />
          </div>
        ) : runningCampaignsQuery.data?.data.length === 0 ? (
          <Empty className="mt-4 border border-muted/30 bg-[rgba(255,255,255,0.03)]">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Sparkles className="h-16 w-16 text-gray-500" />
              </EmptyMedia>
              <EmptyTitle>No Active Campaigns</EmptyTitle>
              <EmptyDescription>
                There are no active campaigns at the moment. Check back soon for
                new opportunities!
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mt-4">
              {runningCampaignsQuery.data?.data.map((campaign: Campaign) => (
                <CampaignCard
                  key={
                    isCampaignSummary(campaign) ? campaign.uuid : campaign.id
                  }
                  campaign={campaign}
                  isActive={true}
                  isJoined={isJoined(campaign)}
                  isEnded={isEnded(campaign)}
                  buttonText={"Start Earning"}
                  onCampaignClick={handleCampaignClick}
                  formatDate={formatDate}
                  getCampaignDates={getCampaignDates}
                  getAvatarUrl={getAvatarUrl}
                />
              ))}
            </div>
            {runningCampaignsQuery.data?.metadata?.pagination && (
              <CampaignPagination
                page={activePage}
                totalPages={Math.ceil(
                  (runningCampaignsQuery.data.metadata.pagination.total ?? 0) /
                    pageSize,
                )}
                totalItems={
                  runningCampaignsQuery.data.metadata.pagination.total ?? 0
                }
                pageSize={pageSize}
                onPreviousPage={() =>
                  setActivePage(Math.max(activePage - 1, 1))
                }
                onNextPage={() =>
                  setActivePage(
                    Math.min(
                      activePage + 1,
                      Math.ceil(
                        (runningCampaignsQuery.data?.metadata?.pagination
                          .total ?? 0) / pageSize,
                      ),
                    ),
                  )
                }
              />
            )}
          </>
        )}

        {/* Upcoming */}
        <h2 className="text-white text-2xl sm:text-3xl md:text-5xl font-bold leading-[130%] mt-14">
          Upcoming
        </h2>

        {upcomingCampaignsQuery.isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mt-4">
            {[...Array(4)].map((_, i) => (
              <CampaignCardSkeleton key={i} />
            ))}
          </div>
        ) : upcomingCampaignsQuery.isError ? (
          <div className="mt-4">
            <ErrorCard
              message="Failed to load upcoming campaigns"
              onRetry={() => upcomingCampaignsQuery.refetch()}
            />
          </div>
        ) : upcomingCampaignsQuery.data?.data.length === 0 ? (
          <Empty className="mt-4 border border-muted/30 bg-[rgba(255,255,255,0.03)]">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Sparkles className="h-16 w-16 text-gray-500" />
              </EmptyMedia>
              <EmptyTitle>No Upcoming Campaigns</EmptyTitle>
              <EmptyDescription>
                There are no upcoming campaigns scheduled. Check back soon for new
                opportunities!
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mt-4">
              {upcomingCampaignsQuery.data?.data.map((campaign: Campaign) => (
                <CampaignCard
                  key={
                    isCampaignSummary(campaign) ? campaign.uuid : campaign.id
                  }
                  campaign={campaign}
                  isActive={false}
                  isJoined={isJoined(campaign)}
                  isEnded={isEnded(campaign)}
                  buttonText={"Join Now"}
                  onCampaignClick={handleCampaignClick}
                  formatDate={formatDate}
                  getCampaignDates={getCampaignDates}
                  getAvatarUrl={getAvatarUrl}
                  isUpcoming={true}
                />
              ))}
            </div>
            {upcomingCampaignsQuery.data?.metadata?.pagination && (
              <CampaignPagination
                page={upcomingPage}
                totalPages={Math.ceil(
                  (upcomingCampaignsQuery.data.metadata.pagination.total ?? 0) /
                    pageSize,
                )}
                totalItems={
                  upcomingCampaignsQuery.data.metadata.pagination.total ?? 0
                }
                pageSize={pageSize}
                onPreviousPage={() =>
                  setUpcomingPage(Math.max(upcomingPage - 1, 1))
                }
                onNextPage={() =>
                  setUpcomingPage(
                    Math.min(
                      upcomingPage + 1,
                      Math.ceil(
                        (upcomingCampaignsQuery.data?.metadata?.pagination
                          .total ?? 0) / pageSize,
                      ),
                    ),
                  )
                }
              />
            )}
          </>
        )}

        {/* Finished */}
        <h2 className="text-white text-2xl sm:text-3xl md:text-5xl font-bold leading-[130%] mt-14">
          Finished
        </h2>

        {completedCampaignsQuery.isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mt-4">
            {[...Array(4)].map((_, i) => (
              <CampaignCardSkeleton key={i} />
            ))}
          </div>
        ) : completedCampaignsQuery.isError ? (
          <div className="mt-4">
            <ErrorCard
              message="Failed to load finished campaigns"
              onRetry={() => completedCampaignsQuery.refetch()}
            />
          </div>
        ) : completedCampaignsQuery.data?.data.length === 0 ? (
          <Empty className="mt-4 border border-muted/30 bg-[rgba(255,255,255,0.03)]">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Trophy className="h-16 w-16 text-gray-500" />
              </EmptyMedia>
              <EmptyTitle>No Finished Campaigns</EmptyTitle>
              <EmptyDescription>
                No campaigns have been completed yet. Join active campaigns to
                start earning!
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mt-4">
              {completedCampaignsQuery.data?.data.map((campaign: Campaign) => (
                <CampaignCard
                  key={
                    isCampaignSummary(campaign) ? campaign.uuid : campaign.id
                  }
                  campaign={campaign}
                  isActive={false}
                  isJoined={isJoined(campaign)}
                  isEnded={isEnded(campaign)}
                  buttonText={"See Results"}
                  onCampaignClick={handleCampaignClick}
                  formatDate={formatDate}
                  getCampaignDates={getCampaignDates}
                  getAvatarUrl={getAvatarUrl}
                />
              ))}
            </div>
            {completedCampaignsQuery.data?.metadata?.pagination && (
              <CampaignPagination
                page={finishedPage}
                totalPages={Math.ceil(
                  (completedCampaignsQuery.data.metadata.pagination.total ??
                    0) / pageSize,
                )}
                totalItems={
                  completedCampaignsQuery.data.metadata.pagination.total ?? 0
                }
                pageSize={pageSize}
                onPreviousPage={() =>
                  setFinishedPage(Math.max(finishedPage - 1, 1))
                }
                onNextPage={() =>
                  setFinishedPage(
                    Math.min(
                      finishedPage + 1,
                      Math.ceil(
                        (completedCampaignsQuery.data?.metadata?.pagination
                          .total ?? 0) / pageSize,
                      ),
                    ),
                  )
                }
              />
            )}
          </>
        )}
      </main>
      <Image
        src="/assets/hero-eclipse-1.png"
        alt="hero eclipse 1"
        width={1024}
        height={1024}
        className="absolute top-[-70px] sm:top-[-75px] md:top-[-100px] pointer-events-none"
      />
    </div>
  );
}

