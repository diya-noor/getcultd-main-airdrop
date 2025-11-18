"use client";

import { useState } from "react";
import { useGetReferralsCode } from "@/hooks/get-referrals-code";
import { useGetReferralsStats } from "@/hooks/get-referrals-stats";
import { useGetReferralsRewards } from "@/hooks/get-referrals-rewards";
import { ReferralLinkSection } from "../my-account/referrals/referral-link-section";
import { RewardSummary } from "../my-account/referrals/reward-summary";
import { TabNavigation } from "../my-account/referrals/tab-navigation";
import { UserReferralMetrics } from "../my-account/referrals/user-referral-metrics";
import { ProjectReferralMetrics } from "../my-account/referrals/project-referral-metrics";
import { useGetReferralsHistory } from "@/hooks/get-referrals-history";
import { RefreshCw, Gift } from "lucide-react";
import { Button } from "../ui/button";

export function ReferralsTab() {
  const [activeTab, setActiveTab] = useState<"users" | "projects">("users");

  // Fetch real data from backend
  const {
    data: referralCode,
    isLoading: codeLoading,
    refetch: refetchCode,
  } = useGetReferralsCode();
  const {
    data: referralStats,
    isLoading: statsLoading,
    refetch: refetchStats,
  } = useGetReferralsStats();
  const {
    data: referralRewards,
    isLoading: rewardsLoading,
    refetch: refetchRewards,
  } = useGetReferralsRewards();

  const {
    data: referralsHistory,
    isLoading: isReferralsHistory,
    refetch: refetchReferralsHistory,
  } = useGetReferralsHistory();

  const isLoading =
    codeLoading || statsLoading || rewardsLoading || isReferralsHistory;
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await Promise.all([
        refetchCode(),
        refetchStats(),
        refetchRewards(),
        refetchReferralsHistory(),
      ]);
    } catch (error) {
      console.error("Failed to refresh referral data:", error);
    } finally {
      setIsRefreshing(false);
    }
  };

  // Filter rewards by type
  const dappUserRewards =
    referralRewards?.rewardsHistory.filter(
      (r) => r.rewardType === "dapp_user",
    ) || [];
  const appUserRewards =
    referralRewards?.rewardsHistory.filter(
      (r) => r.rewardType === "app_user",
    ) || [];

  // Calculate metrics for each type using summary data from API when available
  const dappUserMetrics = {
    totalEarned:
      referralRewards?.totalEarned ||
      dappUserRewards.reduce((sum, r) => sum + r.amount, 0),
    disbursed:
      referralRewards?.disbursedRewards ||
      dappUserRewards
        .filter((r) => r.status === "disbursed")
        .reduce((sum, r) => sum + r.amount, 0),
    pending:
      referralRewards?.pendingRewards ||
      dappUserRewards
        .filter((r) => r.status === "pending")
        .reduce((sum, r) => sum + r.amount, 0),
    requested:
      referralRewards?.requestedRewards ||
      dappUserRewards
        .filter((r) => r.status === "withdraw_requested")
        .reduce((sum, r) => sum + r.amount, 0),
    count: dappUserRewards.length,
  };

  const appUserMetrics = {
    totalEarned: appUserRewards.reduce((sum, r) => sum + r.amount, 0),
    disbursed: appUserRewards
      .filter((r) => r.status === "disbursed")
      .reduce((sum, r) => sum + r.amount, 0),
    pending: appUserRewards
      .filter((r) => r.status === "pending")
      .reduce((sum, r) => sum + r.amount, 0),
    requested: appUserRewards
      .filter((r) => r.status === "withdraw_requested")
      .reduce((sum, r) => sum + r.amount, 0),
    count: referralStats?.subscribedProjects || appUserRewards.length,
  };

  const totalRewardsAvailable =
    referralRewards?.pendingRewards || referralStats?.claimableBalance || 0;

  return (
    <div className="space-y-6 max-w-7xl mx-auto w-full">
      {/* Header with refresh button */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2 sm:gap-3">
          <Gift className="h-5 w-5 sm:h-6 sm:w-6 text-custom-purple" />
          <h2 className="text-lg sm:text-xl font-bold">My Referrals</h2>
        </div>
        <Button
          onClick={handleRefresh}
          disabled={isRefreshing}
          variant="outline"
          size="sm"
        >
          <RefreshCw
            className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
          />
          Refresh
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left column */}
        <div className="space-y-6">
          <ReferralLinkSection
            referralLink={referralCode?.link}
            isLoading={codeLoading || isRefreshing}
          />

          <RewardSummary
            totalRewardsAvailable={totalRewardsAvailable}
            isLoading={isLoading || isRefreshing}
          />
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

          {activeTab === "users" && (
            <UserReferralMetrics
              referralStats={referralStats}
              dappUserMetrics={dappUserMetrics}
              totalReferralVisits={referralsHistory?.pagination.total || 0}
              isLoading={statsLoading || rewardsLoading || isRefreshing}
            />
          )}

          {activeTab === "projects" && (
            <ProjectReferralMetrics
              appUserMetrics={appUserMetrics}
              referralStats={referralStats}
              totalReferralVisits={referralsHistory?.pagination.total || 0}
              isLoading={rewardsLoading || isRefreshing}
            />
          )}
        </div>
      </div>
    </div>
  );
}
