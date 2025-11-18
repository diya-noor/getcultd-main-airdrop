"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "../../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../../ui/popover";
import { useGetReferralsRewards } from "../../../hooks/get-referrals-rewards";
import { useReferralsWithdraw } from "../../../hooks/use-referrals-withdraw";
import { ReferralRewardHistoryDto } from "../../../app/types";
import { Skeleton } from "@/components/ui/skeleton";

interface RewardSummaryProps {
  totalRewardsAvailable: number;
  isLoading?: boolean;
}

export function RewardSummary({
  totalRewardsAvailable,
  isLoading,
}: RewardSummaryProps) {
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const { data: rewardsData, isLoading: rewardsLoading } =
    useGetReferralsRewards();
  const withdrawMutation = useReferralsWithdraw();

  // Get pending rewards grouped by type
  const pendingRewards =
    rewardsData?.rewardsHistory?.filter(
      (reward) => reward.status === "pending",
    ) || [];

  const groupedRewards = pendingRewards.reduce(
    (acc, reward) => {
      if (!acc[reward.rewardType]) {
        acc[reward.rewardType] = [];
      }
      acc[reward.rewardType].push(reward);
      return acc;
    },
    {} as Record<string, ReferralRewardHistoryDto[]>,
  );

  const handleClaimRewards = (rewards: ReferralRewardHistoryDto[]) => {
    rewards.forEach((reward) => {
      withdrawMutation.mutate(
        {
          rewardId: reward.id,
          rewardType: reward.rewardType,
        },
        {
          onSuccess: () => {
            toast.success(
              `Withdrawal requested for ${reward.amount.toLocaleString()} $CULTD`,
            );
          },
          onError: (error) => {
            toast.error(error.message || "Failed to request withdrawal");
          },
        },
      );
    });
    setIsPopoverOpen(false);
  };

  if (isLoading || rewardsLoading) {
    return (
      <div className="p-4 bg-gradient-to-r from-custom-purple/10 to-transparent rounded-xl border border-custom-purple/20">
        <Skeleton className="h-4 bg-gray-700 mb-2 w-1/2" />
        <Skeleton className="h-8 bg-gray-700 w-3/4" />
      </div>
    );
  }

  return (
    <div className="p-4 bg-gradient-to-r from-custom-purple/10 to-transparent rounded-xl border border-custom-purple/20">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex-1">
          <p className="text-sm text-gray-400 mb-1">Total Available Rewards</p>
          <p className="text-2xl sm:text-3xl font-bold text-custom-purple">
            {totalRewardsAvailable.toLocaleString()} $CULTD
          </p>
        </div>
        {totalRewardsAvailable > 0 ||
          (true && (
            <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
              <PopoverTrigger asChild>
                <Button
                  size="sm"
                  // disabled={
                  //   withdrawMutation.isPending ||
                  //   Object.keys(groupedRewards).length === 0
                  // }
                  className="bg-custom-purple hover:bg-custom-purple/90 h-10 sm:h-9 w-full sm:w-auto disabled:opacity-50"
                >
                  {withdrawMutation.isPending ? "Claiming..." : "Claim Rewards"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-semibold text-sm">
                      Select Reward Type to Claim
                    </h3>
                    <p className="text-xs text-gray-400">
                      You can claim different types of referral rewards
                    </p>
                  </div>

                  {Object.entries(groupedRewards).map(
                    ([rewardType, rewards]) => {
                      const totalAmount = rewards.reduce(
                        (sum, reward) => sum + reward.amount,
                        0,
                      );
                      const displayName =
                        rewardType === "app_user"
                          ? "dApp Users"
                          : "Web3 Projects";

                      return (
                        <div
                          key={rewardType}
                          className="p-3 border border-gray-700 rounded-lg"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h4 className="font-medium text-sm">
                                {displayName}
                              </h4>
                              <p className="text-xs text-gray-400">
                                {rewards.length} reward
                                {rewards.length > 1 ? "s" : ""} available
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-custom-purple">
                                {totalAmount.toLocaleString()} $CULTD
                              </p>
                            </div>
                          </div>
                          <Button
                            size="sm"
                            onClick={() => handleClaimRewards(rewards)}
                            className="w-full bg-custom-purple hover:bg-custom-purple/90 text-xs"
                            disabled={withdrawMutation.isPending}
                          >
                            Claim {displayName}
                          </Button>
                        </div>
                      );
                    },
                  )}

                  {Object.keys(groupedRewards).length === 0 && (
                    <p className="text-sm text-gray-400 text-center py-4">
                      No pending rewards available for claiming
                    </p>
                  )}
                </div>
              </PopoverContent>
            </Popover>
          ))}
      </div>
    </div>
  );
}
