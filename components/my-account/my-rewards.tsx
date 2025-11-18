import { Clock, DollarSign, Info } from "lucide-react";
import { Dispatch, memo, SetStateAction } from "react";
import { Campaign, JoinedCampaigns, WithdrawRequest } from "@/app/types";
import { toast } from "sonner";
import { getCurrencyDisplay } from "@/lib/campaign";
import { useAccount } from "wagmi";
import { useWallet } from "@solana/wallet-adapter-react";
import { useGetWithdrawRequests } from "@/hooks/get-withdraw-requests";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Skeleton } from "@/components/ui/skeleton";

interface MyRewardsProps {
  isLoading: boolean;
  participantData?: JoinedCampaigns[];
  setIsOpen: (open: boolean) => void;
  setSelectCampaign: Dispatch<SetStateAction<Campaign | null>>;
}

export const MyRewards = memo(function MyRewards({
  isLoading,
  participantData,
  setIsOpen,
  setSelectCampaign,
}: MyRewardsProps) {
  const { address } = useAccount();
  const { connected: solanaConnected } = useWallet();

  const { data } = useGetWithdrawRequests("pending");

  const withdrawRequests: WithdrawRequest[] = data?.data || [];

  const handleWithdraw = (campaign: Campaign) => {
    const isCampaignOngoing = () => {
      // Fallback: calculate based on start date and duration
      const startDate = new Date(campaign.startDate);
      const endDate = new Date(
        startDate.getTime() + campaign.durationDays * 24 * 60 * 60 * 1000,
      );
      const now = new Date();

      return now < endDate;
    };

    if (!address || !solanaConnected) {
      toast.error("Please connect both ETH and Solana wallets first");
      return;
    }

    const campaignReward = participantData?.find(
      (it) => it.campaign.id === campaign.id,
    );

    if (!campaignReward) {
      toast.error("You have not joined this campaign");
      return;
    }

    const ongoing = isCampaignOngoing();

    // Enforce: withdraw only from finished campaigns
    if (ongoing) {
      toast.error(
        "Withdrawals are only available after the campaign finishes.",
      );
      return;
    }

    setSelectCampaign(campaign);
    setIsOpen(true);
  };

  // Helpers and derived lists
  const isFinished = (campaign: Campaign) => {
    const startDate = new Date(campaign.startDate);
    const endDate = new Date(
      startDate.getTime() + campaign.durationDays * 24 * 60 * 60 * 1000,
    );
    return new Date() >= endDate;
  };

  const getPendingForCampaign = (name: string) =>
    (withdrawRequests || [])
      .filter((wr) => wr.campaignName === name && wr.amount > 0)
      .reduce((sum, wr) => sum + wr.amount, 0);

  const finishedClaimables = (participantData || [])
    .filter((it) => isFinished(it.campaign))
    .filter((it) => it.availableTokensForWithdraw > 0);

  const ongoingRewards = (participantData || [])
    .filter((it) => !isFinished(it.campaign))
    .filter((it) => it.availableTokensForWithdraw > 0);

  return (
    <div className="flex flex-col gap-4 sm:gap-6 mb-6 sm:mb-10">
      <div className="flex items-center gap-2">
        <h4 className="text-base sm:text-lg font-bold flex items-center gap-2">
          <DollarSign className="h-5 w-5 text-purple-400" />
          My Rewards
        </h4>
        <Tooltip>
          <TooltipTrigger asChild>
            <Info className="h-4 w-4 text-gray-400 cursor-help" />
          </TooltipTrigger>
          <TooltipContent side="right" className="max-w-xs">
            <p>
              Track your rewards from all campaigns. Finished campaigns can be
              withdrawn, while ongoing campaign rewards are visible but not yet
              claimable.
            </p>
          </TooltipContent>
        </Tooltip>
      </div>
      <div className="flex flex-col gap-3">
        {isLoading && (
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-gray-900/40 to-gray-900/20 border border-gray-800/50">
              <Skeleton className="h-5 w-1/2 bg-gray-700/70" />
              <Skeleton className="h-5 w-1/4 bg-gray-700/70" />
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-gray-900/40 to-gray-900/20 border border-gray-800/50">
              <Skeleton className="h-5 w-2/3 bg-gray-700/70" />
              <Skeleton className="h-5 w-1/5 bg-gray-700/70" />
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-gray-900/40 to-gray-900/20 border border-gray-800/50">
              <Skeleton className="h-5 w-1/3 bg-gray-700/70" />
              <Skeleton className="h-5 w-1/4 bg-gray-700/70" />
            </div>
          </div>
        )}
        {finishedClaimables.map((item) => {
          const pendingAmt = getPendingForCampaign(item.campaign.name);
          const isDisabled = pendingAmt > 0;

          const rewardCard = (
            <div
              key={item.id}
              onClick={
                isDisabled ? undefined : () => handleWithdraw(item.campaign)
              }
              className={
                "flex items-center justify-between text-sm sm:text-base p-4 rounded-lg transition-all border " +
                (isDisabled
                  ? "opacity-60 cursor-not-allowed bg-gray-900/30 border-gray-800/50"
                  : "cursor-pointer hover:bg-purple-500/10 hover:border-purple-500/30 bg-gradient-to-r from-gray-900/40 to-gray-900/20 border-gray-800/50")
              }
              aria-disabled={isDisabled}
            >
              <p className="truncate max-w-[60%] font-medium">
                {item.campaign.name}
              </p>
              <div className="text-right">
                <p className="font-bold text-[#2DFFB5] text-base sm:text-lg">
                  {item.availableTokensForWithdraw.toFixed(2)}{" "}
                  <span className="text-xs sm:text-sm font-normal text-white/80">
                    {getCurrencyDisplay(
                      item.campaign.tokenTicker,
                      item.campaign.rewardCurrency,
                    )}{" "}
                  </span>
                </p>
                {pendingAmt > 0 && (
                  <p className="text-xs text-white/60 mt-1">
                    Pending: {pendingAmt.toFixed(2)}{" "}
                    <span className="text-white/50">
                      {getCurrencyDisplay(
                        item.campaign.tokenTicker,
                        item.campaign.rewardCurrency,
                      )}
                    </span>
                  </p>
                )}
              </div>
            </div>
          );

          if (isDisabled) {
            return (
              <Tooltip key={item.id}>
                <TooltipTrigger asChild>{rewardCard}</TooltipTrigger>
                <TooltipContent side="top" className="max-w-xs">
                  <p>
                    You already have a pending withdrawal request for this
                    campaign. Please wait for approval before requesting another
                    withdrawal.
                  </p>
                </TooltipContent>
              </Tooltip>
            );
          }

          return rewardCard;
        })}

        {/* Ongoing Campaign Rewards */}
        {ongoingRewards.map((item) => {
          const ongoingCard = (
            <div
              key={item.id}
              className="flex items-center justify-between text-sm sm:text-base p-4 rounded-lg transition-all border opacity-60 cursor-not-allowed bg-gray-900/30 border-gray-800/50"
              aria-disabled={true}
            >
              <div className="flex flex-col gap-1 truncate max-w-[60%]">
                <p className="font-medium truncate">{item.campaign.name}</p>
                <p className="text-xs text-yellow-400/80 flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  Campaign ongoing
                </p>
              </div>
              <div className="text-right">
                <p className="font-bold text-yellow-400/80 text-base sm:text-lg">
                  {item.availableTokensForWithdraw.toFixed(2)}{" "}
                  <span className="text-xs sm:text-sm font-normal text-white/60">
                    {getCurrencyDisplay(
                      item.campaign.tokenTicker,
                      item.campaign.rewardCurrency,
                    )}{" "}
                  </span>
                </p>
              </div>
            </div>
          );

          return (
            <Tooltip key={item.id}>
              <TooltipTrigger asChild>{ongoingCard}</TooltipTrigger>
              <TooltipContent side="top" className="max-w-xs">
                <p>
                  This campaign is still ongoing. Rewards will be available for
                  withdrawal once the campaign finishes.
                </p>
              </TooltipContent>
            </Tooltip>
          );
        })}

        {finishedClaimables.length === 0 && ongoingRewards.length === 0 && (
          <div className="text-center p-8 border-2 border-dashed border-gray-700/50 rounded-lg bg-gray-900/20">
            <DollarSign className="h-8 w-8 text-gray-600 mx-auto mb-2" />
            <p className="text-sm text-gray-400">No campaign rewards yet</p>
            <p className="text-xs text-gray-500 mt-1">
              Complete campaigns to earn rewards
            </p>
          </div>
        )}
        {finishedClaimables.length > 0 && (
          <p className="text-xs text-gray-500 bg-gray-900/30 p-2 rounded border border-gray-800/50">
            💡 Click a finished campaign reward to request withdrawal.
          </p>
        )}
        <div className="flex flex-col gap-3 mt-4">
          {withdrawRequests?.some((it) => it.amount > 0) && (
            <div className="flex items-center gap-2">
              <h4 className="text-base sm:text-lg font-bold flex items-center gap-2">
                <Clock className="h-5 w-5 text-purple-400" /> Pending
                Withdrawals
              </h4>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Info className="h-4 w-4 text-gray-400 cursor-help" />
                </TooltipTrigger>
                <TooltipContent side="right" className="max-w-xs">
                  <p>
                    Withdrawal requests that are awaiting approval from project
                    admins. You will be notified once they are processed.
                  </p>
                </TooltipContent>
              </Tooltip>
            </div>
          )}
          {withdrawRequests
            ?.filter((it) => it.amount > 0)
            .map((item, index) => {
              const campaign = participantData?.find(
                (it) => it.campaign.name === item.campaignName,
              );
              return (
                <div
                  key={index}
                  className="flex items-center justify-between text-sm sm:text-base p-4 rounded-lg bg-gradient-to-r from-orange-900/20 to-orange-900/10 border border-orange-800/30 hover:border-orange-700/50 transition-all"
                >
                  <p className="truncate max-w-[60%] font-medium">
                    {item.campaignName}
                  </p>
                  <p className="font-bold text-orange-400 text-base sm:text-lg">
                    {item.amount.toFixed(2)}{" "}
                    <span className="text-xs sm:text-sm font-normal text-white/70">
                      {getCurrencyDisplay(
                        campaign?.campaign.tokenTicker,
                        campaign?.campaign.rewardCurrency,
                      )}
                    </span>
                  </p>
                </div>
              );
            })}
          {withdrawRequests?.some((it) => it.amount > 0) && (
            <p className="text-xs text-gray-500 bg-gray-900/30 p-2 rounded border border-gray-800/50">
              ⏳ Please wait for the project admins to approve your withdrawal
              requests.
            </p>
          )}
        </div>
      </div>
    </div>
  );
});
