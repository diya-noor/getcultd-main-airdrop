import { ReferralStatsResponseDto } from "@/app/types";
import { Skeleton } from "@/components/ui/skeleton";

interface DappUserMetrics {
  totalEarned: number;
  disbursed: number;
  pending: number;
  requested: number;
  count: number;
}

interface UserReferralMetricsProps {
  referralStats?: ReferralStatsResponseDto;
  dappUserMetrics: DappUserMetrics;
  totalReferralVisits?: number;
  isLoading?: boolean;
}

export function UserReferralMetrics({
  referralStats,
  dappUserMetrics,
  totalReferralVisits = 0,
  isLoading,
}: UserReferralMetricsProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 bg-gray-900/30 rounded-lg">
            <Skeleton className="h-3 mb-2 bg-gray-700" />
            <Skeleton className="h-6 bg-gray-700" />
          </div>
          <div className="p-4 bg-gray-900/30 rounded-lg">
            <Skeleton className="h-3 mb-2 bg-gray-700" />
            <Skeleton className="h-6 bg-gray-700" />
          </div>
        </div>
        <div className="p-4 bg-gray-900/50 rounded-xl border border-white/5">
          <Skeleton className="h-4 mb-3 bg-gray-700" />
          <div className="space-y-2">
            <Skeleton className="h-3 bg-gray-700" />
            <Skeleton className="h-3 bg-gray-700" />
            <Skeleton className="h-3 bg-gray-700" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 bg-gray-900/30 rounded-lg text-center">
            <Skeleton className="h-3 mb-2 bg-gray-700 mx-auto" />
            <Skeleton className="h-5 mb-2 bg-gray-700 mx-auto" />
            <Skeleton className="h-3 w-16 bg-gray-700 mx-auto" />
          </div>
          <div className="p-4 bg-gray-900/30 rounded-lg text-center">
            <Skeleton className="h-3 mb-2 bg-gray-700 mx-auto" />
            <Skeleton className="h-5 mb-2 bg-gray-700 mx-auto" />
            <Skeleton className="h-3 w-16 bg-gray-700 mx-auto" />
          </div>
          <div className="p-4 bg-custom-purple/20 rounded-lg text-center border border-custom-purple/30">
            <Skeleton className="h-3 mb-2 bg-gray-700 mx-auto" />
            <Skeleton className="h-5 mb-2 bg-gray-700 mx-auto" />
            <Skeleton className="h-3 w-16 bg-gray-700 mx-auto" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Top metrics grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="p-4 bg-gray-900/30 rounded-lg">
          <p className="text-sm text-gray-400 mb-2">Total Referrals</p>
          <p className="text-xl sm:text-2xl font-semibold">
            {totalReferralVisits}
          </p>
        </div>
        <div className="p-4 bg-gray-900/30 rounded-lg">
          <p className="text-sm text-gray-400 mb-2">Qualified Users</p>
          <p className="text-xl sm:text-2xl font-semibold">
            {referralStats?.qualifiedUsers || 0}
          </p>
        </div>
      </div>

      {/* Referral breakdown */}
      <div className="p-4 bg-gray-900/50 rounded-xl border border-white/5">
        <h5 className="text-base font-medium mb-3">Referral Breakdown</h5>
        <div className="space-y-3">
          <div className="flex justify-between items-center min-w-0">
            <span className="text-sm text-gray-400 truncate ">
              Total Referrals
            </span>
            <span className="text-base font-semibold text-white shrink-0">
              {totalReferralVisits}
            </span>
          </div>

          <div className="flex justify-between items-center min-w-0">
            <span className="text-sm text-gray-400 truncate ">
              Signed Up Users
            </span>
            <span className="text-base font-semibold text-gray-300 shrink-0">
              {(referralStats?.totalUserSignups || 0).toLocaleString()}
            </span>
          </div>

          <div className="flex justify-between items-center min-w-0">
            <span className="text-sm text-gray-400 truncate ">
              Qualified for Reward Users
            </span>
            <span className="text-base font-semibold text-green-400 shrink-0">
              {referralStats?.qualifiedUsers || 0}
            </span>
          </div>
        </div>
      </div>

      {/* Rewards grid - responsive layout */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-4 bg-gray-900/30 rounded-lg text-center min-w-0">
          <p className="text-sm text-gray-400 mb-2">Total Earned</p>
          <p className="text-lg font-semibold break-words">
            {dappUserMetrics.totalEarned > 0
              ? `${(dappUserMetrics.totalEarned / 1000).toFixed(0)}K`
              : "0"}
          </p>
          <p className="text-sm text-gray-500">$CULTD</p>
        </div>
        <div className="p-4 bg-gray-900/30 rounded-lg text-center min-w-0">
          <p className="text-sm text-gray-400 mb-2">Disbursed</p>
          <p className="text-lg font-semibold break-words">
            {dappUserMetrics.disbursed > 0
              ? `${(dappUserMetrics.disbursed / 1000).toFixed(0)}K`
              : "0"}
          </p>
          <p className="text-sm text-gray-500">$CULTD</p>
        </div>
        <div className="p-4 bg-custom-purple/20 rounded-lg text-center border border-custom-purple/30 min-w-0">
          <p className="text-sm text-gray-400 mb-2">Available</p>
          <p className="text-lg font-semibold text-custom-purple break-words">
            {dappUserMetrics.pending > 0
              ? `${(dappUserMetrics.pending / 1000).toFixed(0)}K`
              : "0"}
          </p>
          <p className="text-sm text-custom-purple/70">$CULTD</p>
        </div>
      </div>

      <div className="p-4 bg-gray-900/50 rounded-xl border border-white/5">
        <div className="flex justify-between items-center mb-3 min-w-0">
          <span className="text-sm text-gray-400 truncate ">
            Reward Amount per dApp User
          </span>
          <span className="text-xl font-semibold text-custom-purple shrink-0">
            Up to{" "}
            {referralStats?.rewardPerUser
              ? `${(referralStats.rewardPerUser / 1000).toFixed(0)}K`
              : "2K"}
          </span>
        </div>
        <p className="text-sm text-gray-500">
          Each qualified dAp user earns up to{" "}
          {referralStats?.rewardPerUser
            ? `${(referralStats.rewardPerUser / 1000).toFixed(0)}K`
            : "2K"}{" "}
          $CULTD
        </p>
      </div>
    </div>
  );
}
