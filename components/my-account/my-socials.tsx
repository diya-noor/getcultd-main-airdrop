import { Info, Link as LinkIcon, TrendingDown, TrendingUp } from "lucide-react";
import Image from "next/image";
import { memo } from "react";
import { ActionButton } from "./action-button";
import { Slider } from "../ui/slider";
import { useMe } from "@/hooks/get-me";
import { useUserScores } from "@/hooks/get-user-scores";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { Skeleton } from "@/components/ui/skeleton";

interface MySocialsProps {
  twitterUsername?: string;
  isLoading?: boolean;
}

export const MySocials = memo(function MySocials({
  twitterUsername,
  isLoading = false,
}: MySocialsProps) {
  const { data: userData } = useMe();

  const { data: userScores, isLoading: userScoresLoading } = useUserScores(
    userData?.data?.twitterUsername ? [userData.data.twitterUsername] : [],
  );

  const userScore = userScores?.[0].score || 0;
  const scoreWeekDelta = userScores?.[0].scoreWeekDelta || 0;
  const scoreMonthDelta = userScores?.[0].scoreMonthDelta || 0;

  function scaleUserScore(score: number): number {
    // Scale the influence score for the slider display
    if (score <= 100) {
      // 0-100 maps to slider 0-500
      return Math.round((score / 100) * 500);
    } else if (score <= 500) {
      // 100-500 maps to slider 500-1000
      return Math.round(500 + ((score - 100) / 400) * 500);
    } else if (score <= 1000) {
      // 500-1000 maps to slider 1000-1500
      return Math.round(1000 + ((score - 500) / 500) * 500);
    } else if (score <= 2000) {
      // 1000-2000 maps to slider 1500-2000
      return Math.round(1500 + ((score - 1000) / 1000) * 500);
    } else {
      // 2000+ maps to slider 2000-2500
      return Math.min(2500, Math.round(2000 + ((score - 2000) / 1000) * 500));
    }
  }

  if (isLoading || userScoresLoading) {
    return (
      <div className="flex flex-col gap-4 sm:gap-6 mb-6 sm:mb-10">
        <div className="flex items-center gap-2 sm:gap-3">
          <LinkIcon className="h-5 w-5 sm:h-6 sm:w-6 text-custom-purple" />
          <h2 className="text-lg sm:text-xl font-bold">My Socials</h2>
        </div>
        <div className="flex flex-col gap-3">
          <Skeleton className="h-12 bg-gray-900/30 rounded-lg" />
        </div>

        <div className="space-y-4">
          <Skeleton className="h-6 w-32 bg-gray-900/30" />
          <div className="flex justify-center items-center gap-3">
            <Skeleton className="h-6 w-12 bg-gray-900/30" />
            <div className="flex max-w-52 flex-col gap-2.5">
              <Skeleton className="h-4 bg-gray-900/30" />
              <div className="grid grid-cols-6 gap-1">
                <Skeleton className="h-3 bg-gray-900/30" />
                <Skeleton className="h-3 bg-gray-900/30" />
                <Skeleton className="h-3 bg-gray-900/30" />
                <Skeleton className="h-3 bg-gray-900/30" />
                <Skeleton className="h-3 bg-gray-900/30" />
                <Skeleton className="h-3 bg-gray-900/30" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="space-y-2.5">
              <Skeleton className="h-5 bg-gray-900/30" />
              <Skeleton className="h-5 bg-gray-900/30" />
              <Skeleton className="h-5 bg-gray-900/30" />
            </div>
            <div className="space-y-2.5">
              <Skeleton className="h-5 bg-gray-900/30" />
              <Skeleton className="h-5 bg-gray-900/30" />
              <Skeleton className="h-5 bg-gray-900/30" />
              <Skeleton className="h-5 bg-gray-900/30" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 sm:gap-6 mb-6 sm:mb-10">
      <div className="flex items-center gap-2 sm:gap-3">
        <LinkIcon className="h-5 w-5 sm:h-6 sm:w-6 text-custom-purple" />
        <h2 className="text-lg sm:text-xl font-bold">My Socials</h2>
      </div>
      <div className="flex flex-col gap-3">
        <ActionButton
          icon={
            <Image
              src="/assets/icons/twitter-x-512.png"
              alt="Twitter"
              width={16}
              height={16}
            />
          }
          href={`https://x.com/${twitterUsername}`}
        >
          https://x.com/{twitterUsername}
        </ActionButton>
      </div>

      <div className="space-y-4">
        <Tooltip>
          <TooltipTrigger asChild className="hidden md:flex">
            <button className="text-base sm:text-lg font-bold flex items-center gap-2">
              <span>Grinder Score</span>
              <Info className="h-3.5 w-3.5 text-gray-400" />
            </button>
          </TooltipTrigger>
          <TooltipContent>
            <p className="max-w-[240px]">
              Your Grinder Score shows the strength of your X influence - how
              many people know and trust you. The higher your score, the more
              points you earn per action.
              <br />
              Think of it like karma: strong grinders get rewarded more.
              <br />
              To grow it, build your X presence organically and connect with top
              influencers, projects, and VCs.
            </p>
          </TooltipContent>
        </Tooltip>

        <div className="flex justify-center items-center gap-6">
          <span className="text-2xl font-bold">{userScore}</span>
          <div className="flex flex-col items-center gap-1 overflow-hidden">
            {scoreMonthDelta !== null && (
              <div
                className={`text-xs flex items-center gap-0.5 ${scoreMonthDelta > 0 ? "text-green-400" : "text-red-400"} leading-tight shrink-0`}
              >
                {scoreMonthDelta > 0 ? (
                  <TrendingUp className="w-2.5 h-2.5" />
                ) : (
                  <TrendingDown className="w-2.5 h-2.5" />
                )}
                <span className="text-nowrap text-xs">
                  {Math.abs(scoreMonthDelta).toFixed(1)} mo
                </span>
              </div>
            )}
            {scoreWeekDelta !== null && (
              <div
                className={`text-xs flex items-center gap-0.5 ${scoreWeekDelta > 0 ? "text-green-400" : "text-red-400"} leading-tight shrink-0`}
              >
                {scoreWeekDelta > 0 ? (
                  <TrendingUp className="w-2.5 h-2.5" />
                ) : (
                  <TrendingDown className="w-2.5 h-2.5" />
                )}
                <span className="text-nowrap text-xs">
                  {Math.abs(scoreWeekDelta).toFixed(1)} wk
                </span>
              </div>
            )}
          </div>
          <div className="flex max-w-52 flex-col gap-2.5">
            <Slider
              value={[scaleUserScore(userScore)]}
              min={0}
              max={2500}
              step={1}
              onValueChange={(value) => {
                console.log(value);
              }}
            />
            <div className="grid grid-cols-6 text-xs text-muted-foreground">
              <span className="text-left">0</span>
              <span className="text-left">100</span>
              <span className="text-center">500</span>
              <span className="text-center">1000</span>
              <span className="text-center">2000</span>
              <span className="text-right">2000+</span>
            </div>
          </div>
        </div>
        <p className="text-xs text-gray-400 md:hidden">
          Your Grinder Score shows the strength of your X influence - how many
          people know and trust you. The higher your score, the more points you
          earn per action.
          <br />
          Think of it like karma: strong grinders get rewarded more.
          <br />
          To grow it, build your X presence organically and connect with top
          influencers, projects, and VCs.
        </p>
      </div>
    </div>
  );
});
