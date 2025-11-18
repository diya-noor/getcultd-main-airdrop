"use client";

import Image from "next/image";
import SocialIcons from "./_components/social-icons";
import Winners from "./_components/winners";
import DailyScore from "./_components/daily-score";
import InfinityBoard from "./_components/infinity-board";
import StatBoxes from "./_components/stat-boxes";
import { CampaignFeed } from "./_components/campaign-feed";
import { Campaign } from "@/app/types";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { getCurrencyDisplay } from "@/lib/campaign";
import { TourModal } from "../modals/tour";
import { useTourStore } from "@/stores/tour";
import { Info } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

async function getCampaign(name: string) {
  const res = await fetch(
    `/api/campaign/by-name?name=${encodeURIComponent(name)}`
  );
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(
      errorData.error || errorData.message || "Failed to load campaign"
    );
  }
  const data = await res.json();
  return data.data;
}

export default function Dashboard({ name }: { name: string }) {
  const {
    data: campaign,
    isLoading,
    error,
    isError,
  } = useQuery({
    queryKey: ["get-campaign", name],
    queryFn: async () => {
      const campaign: Campaign = await getCampaign(name);
      return campaign;
    },
  });

  const router = useRouter();

  const { setIsTourOpen, isTourOpen } = useTourStore();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    const isOnboarded = localStorage.getItem("isOnboarded");

    console.log("Is onboarded:", isOnboarded);

    if (isOnboarded === "true") {
      setIsTourOpen(false);
    } else {
      setIsTourOpen(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run once on mount

  useEffect(() => {
    if (isError) {
      toast.error(error.message || "Something went wrong");
      console.error(error);
      router.push("/");
    }
  }, [error, isError, router]);

  const renderBadge = useMemo(() => {
    if (!campaign) return null;

    const badgeContent = <Info className="w-3.5 h-3.5 ml-1.5" />;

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
        <Badge className="bg-linear-to-r from-[#9747FF] to-[#7B2FD9] border-0 text-white font-semibold text-sm px-4 py-1.5 cursor-pointer hover:opacity-90 transition-opacity">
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
        <Badge className="bg-linear-to-r from-[#2DFFB5] to-[#1DD9A0] border-0 text-black font-semibold text-sm px-4 py-1.5 cursor-pointer hover:opacity-90 transition-opacity">
          Live Token {badgeContent}
        </Badge>
      );

      const content = (
        <div className="space-y-3 p-3">
          <div>
            <div className="font-semibold mb-1">Network</div>
            <div className="text-muted-foreground">
              {campaign.liveTokenNetwork}
            </div>
          </div>
          <div>
            <div className="font-semibold mb-1">Contract Address</div>
            <div className="text-muted-foreground font-mono text-xs break-all max-w-[280px]">
              {campaign.liveTokenAddress}
            </div>
          </div>
        </div>
      );

      if (isMobile) {
        return (
          <Popover>
            <PopoverTrigger asChild>{badge}</PopoverTrigger>
            <PopoverContent className="w-auto p-4 text-sm bg-[#1a1a1a] border-muted/30">
              <div className="space-y-3 p-3">
                <div>
                  <div className="font-semibold text-white mb-1">Network</div>
                  <div className="text-muted-foreground">
                    {campaign.liveTokenNetwork}
                  </div>
                </div>
                <div>
                  <div className="font-semibold text-white mb-1">
                    Contract Address
                  </div>
                  <div className="text-muted-foreground font-mono text-xs break-all max-w-[280px]">
                    {campaign.liveTokenAddress}
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        );
      }

      return (
        <Tooltip>
          <TooltipTrigger asChild>{badge}</TooltipTrigger>
          <TooltipContent className="border-muted/30 max-w-[320px]">
            {content}
          </TooltipContent>
        </Tooltip>
      );
    }
    return null;
  }, [campaign, isMobile]);

  if (isLoading || !campaign) {
    return (
      <div className="text-white flex items-center justify-center h-screen">
        <Spinner className="h-12 w-12 text-[#9747ff]" />
      </div>
    );
  }

  return (
    <div className="relative overflow-x-clip max-w-screen-2xl mx-auto w-full flex flex-col items-center justify-center bg-contain bg-no-repeat bg-center">
      <div className="flex flex-col gap-20 items-center justify-center w-full">
        <div className="md:max-w-[650px] flex flex-col items-center justify-center gap-7 relative mt-10 z-10">
          <div className="relative w-full flex flex-col items-center gap-4">
            <p className="text-white text-center md:text-5xl text-2xl font-bold leading-[130%]">
              {campaign.name}
            </p>
            {renderBadge}
          </div>
          <p className="text-white font-light text-center md:text-xl text-l md:max-w-full max-w-[300px]  leading-8 ">
            Add Quality{" "}
            <span className="text-[#2DFFB5] font-bold"> TWEETS</span> or{" "}
            <span className="text-[#2dFFB5] font-bold"> COMMENTS</span> About{" "}
            {campaign.projectHandle}{" "}
            {campaign.tokenTicker !== "" && <>And {campaign.tokenTicker} </>}
            3-4 Times A Day And{" "}
            <span className="text-[#9747FF] font-bold">
              Earn up to {campaign.dailyTokenRewardPool}{" "}
              {getCurrencyDisplay(
                campaign.tokenTicker,
                campaign.rewardCurrency
              )}{" "}
              Every Day
            </span>
            !
          </p>
        </div>
        <SocialIcons campaign={campaign} />

        {/* Vision and Mission Section */}
        {(campaign.vision || campaign.mission) && (
          <div className="flex flex-col items-center justify-center w-full gap-8 sm:gap-10 md:gap-12 px-4 sm:px-6">
            <div className="w-full max-w-[1130px] grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {campaign.vision && (
                <div className="flex flex-col gap-4 text-white">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold leading-tight text-center md:text-left">
                    {campaign.name}{" "}
                    <span className="text-[#9747FF]">Vision</span>
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg font-light leading-normal sm:leading-relaxed text-muted-foreground text-center md:text-left">
                    {campaign.vision}
                  </p>
                </div>
              )}

              {campaign.mission && (
                <div className="flex flex-col gap-4 text-white">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold leading-tight text-center md:text-left">
                    {campaign.name}{" "}
                    <span className="text-[#2DFFB5]">Mission</span>
                  </h3>
                  <p className="text-sm sm:text-base md:text-lg font-light leading-normal sm:leading-relaxed text-muted-foreground text-center md:text-left">
                    {campaign.mission}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        <StatBoxes campaign={campaign} />

        {/* Defer heavy data-fetching components when tour is open */}
        {!isTourOpen && (
          <>
            <Winners campaign={campaign} />

            {/* Tabs for Leaderboard and Feed */}
            <Tabs defaultValue="leaderboard" className="w-full max-w-[1130px] px-4 sm:px-6">
              <TabsList className="w-full sm:w-max mb-8">
                <TabsTrigger value="leaderboard" className="flex-1 sm:flex-none">
                  Leaderboard
                </TabsTrigger>
                <TabsTrigger value="feed" className="flex-1 sm:flex-none">
                  Feed
                </TabsTrigger>
              </TabsList>

              <TabsContent value="leaderboard" className="space-y-20">
                <InfinityBoard campaign={campaign} />
                <DailyScore campaign={campaign} />
              </TabsContent>

              <TabsContent value="feed">
                <CampaignFeed campaign={campaign} />
              </TabsContent>
            </Tabs>
          </>
        )}

        <div className="h-[0.8px] bg-[linear-gradient(90deg,rgba(0,0,0,0.43)_0%,rgba(255,255,255,0.43)_50%,rgba(0,0,0,0.43)_100%)] w-full max-w-[1130px] mb-20"></div>
      </div>
      <Image
        src="/assets/hero-eclipse-1.png"
        alt="hero eclipse 1"
        width={1024}
        height={1024}
        className="absolute top-[-150px] pointer-events-none"
        loading="eager"
        priority
      />
      <div className="absolute top-3 md:top-0 md:text-7xl text-3xl font-bold text-center pointer-events-none">
        <p
          className="text-transparent font-[sans-serif]"
          style={{
            WebkitTextStroke: "1px rgba(255,255,255,0.25)",
            textShadow: "none",
          }}
        >
          {campaign.name}
        </p>
      </div>

      <TourModal />

      <div className="absolute w-[57.1px] h-[57.1px] top-[633px] left-[110px] z-0 pointer-events-none border border-[#FFFFFF0F] bg-[#FFFFFF0D]"></div>
      <div className="absolute w-[57.1px] h-[57.1px] top-[42px] right-16 z-0 pointer-events-none border border-[#FFFFFF0F] bg-[#FFFFFF0D]"></div>
      <div className="absolute w-[57.1px] h-[57.1px] top-[100px] right-[120px] z-0 pointer-events-none border border-[#FFFFFF0F] bg-[#FFFFFF0D]"></div>
    </div>
  );
}
