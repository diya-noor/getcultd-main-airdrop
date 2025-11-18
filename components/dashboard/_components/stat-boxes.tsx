"use client";

import { Campaign } from "@/app/types";
import { useUltimatePoolStats } from "@/hooks/get-ultimate-pool-stats";
import { getCurrencyDisplay, formatTokenAmount } from "@/lib/campaign";
import { Info } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface StatBoxesProps {
  campaign: Campaign;
}

const StatBox = ({
  title,
  value,
  tooltip,
  gradientFrom,
  gradientTo,
  isLoading,
  currencyDisplay,
}: {
  title: string;
  value: string;
  tooltip: string;
  gradientFrom: string;
  gradientTo: string;
  isLoading: boolean;
  currencyDisplay: string;
}) => {
  const boxContent = (
    <div
      className={`relative bg-linear-to-br from-${gradientFrom} to-${gradientTo} p-px rounded-2xl shadow-xl cursor-help`}
    >
      <div className="bg-linear-to-b from-zinc-950 to-black px-6 py-8 rounded-[15px] flex flex-col items-center gap-4">
        <div className="flex items-center gap-2">
          <h3 className="text-white text-lg font-bold text-center">{title}</h3>
          <Info className="w-4 h-4 text-muted-foreground" />
        </div>

        {isLoading ? (
          <Spinner className="h-8 w-8 text-[#9747ff]" />
        ) : (
          <div className="flex flex-col items-center gap-1">
            <p className="text-3xl font-bold bg-linear-to-r from-white to-white/80 bg-clip-text text-transparent">
              {value}
            </p>
            <p className="text-muted-foreground text-sm font-medium">
              {currencyDisplay}
            </p>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Tooltip */}
      <Tooltip delayDuration={0}>
        <TooltipTrigger asChild className="hidden md:block">
          {boxContent}
        </TooltipTrigger>
        <TooltipContent side="top" className="max-w-sm">
          <p className="text-sm">{tooltip}</p>
        </TooltipContent>
      </Tooltip>

      {/* Mobile Popover */}
      <Popover>
        <PopoverTrigger asChild className="md:hidden">
          {boxContent}
        </PopoverTrigger>
        <PopoverContent
          side="top"
          className="bg-[#1a1a1a] border-muted/30 max-w-xs"
        >
          <p className="text-sm">{tooltip}</p>
        </PopoverContent>
      </Popover>
    </>
  );
};

export default function StatBoxes({ campaign }: StatBoxesProps) {
  const { data, isLoading } = useUltimatePoolStats(campaign.id);

  const ultimatePool = data?.data?.totalAllocatedUltimateRewardToDate ?? 0;
  const totalAllocatedToDate = data?.data?.totalAllocatedDailyRewardToDate ?? 0;

  const ultimateBonusDailyPercentage =
    data?.data?.ultimateBonusDailyPercentage ?? 0;
  const ultimateBonusParticipants = data?.data?.ultimateBonusParticipants ?? 0;

  const currencyDisplay = getCurrencyDisplay(
    campaign.tokenTicker,
    campaign.rewardCurrency,
  );

  const rewardedMaxGrinders = campaign.rewardLimit
    ? campaign.rewardLimit
    : "all grinders";

  const ultimateBonusTooltip = `${ultimateBonusDailyPercentage}% of each daily pool is allocated daily to form the Ultimate Bonus pool - rewarding the top ${ultimateBonusParticipants} grinders at the end of the campaign!`;
  const totalAllocatedTooltip = `The total amount allocated to date to all grinders. Every day, allocation is added to ${rewardedMaxGrinders}.`;

  return (
    <div className="w-full max-w-[1130px] grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 px-4 sm:px-6">
      <StatBox
        title="The Ultimate Bonus"
        value={formatTokenAmount(
          ultimatePool,
          campaign.tokenTicker,
          campaign.rewardCurrency,
        )}
        tooltip={ultimateBonusTooltip}
        gradientFrom="[#9747FF]"
        gradientTo="[#7B2FD9]"
        isLoading={isLoading}
        currencyDisplay={currencyDisplay}
      />
      <StatBox
        title="Total Allocated"
        value={formatTokenAmount(
          totalAllocatedToDate,
          campaign.tokenTicker,
          campaign.rewardCurrency,
        )}
        tooltip={totalAllocatedTooltip}
        gradientFrom="[#2DFFB5]"
        gradientTo="[#1DD9A0]"
        isLoading={isLoading}
        currencyDisplay={currencyDisplay}
      />
    </div>
  );
}
