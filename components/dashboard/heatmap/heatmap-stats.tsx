"use client";

import React from "react";
import { Users, Activity, Eye } from "lucide-react";
import { useGetLeaderboardStats } from "@/hooks/leaderboard/get-leaderboard-stats";
import { Skeleton } from "@/components/ui/skeleton";

const StatCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  total: number;
  delta7d: number;
  delta30d: number;
  leftLabel?: string;
  rightLabel?: string;
  isLoading?: boolean;
}> = ({
  icon,
  title,
  total,
  delta7d,
  delta30d,
  leftLabel = "7D",
  rightLabel = "30D",
  isLoading,
}) => {
  if (isLoading) {
    return (
      <div className="bg-[rgba(255,255,255,0.03)] border border-[#FFFFFF52] rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2">
          <Skeleton className="w-5 h-5 bg-white/10" />
          <Skeleton className="h-4 w-20 bg-white/10" />
        </div>
        <Skeleton className="h-6 bg-white/10 mb-2" />
        <div className="flex gap-4">
          <Skeleton className="h-3 w-12 bg-white/10" />
          <Skeleton className="h-3 w-12 bg-white/10" />
        </div>
      </div>
    );
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toLocaleString();
  };

  return (
    <div className="bg-[rgba(255,255,255,0.03)] border border-[#FFFFFF52] rounded-lg p-4 transition-colors hover:border-[#FFFFFF80]">
      <div className="flex items-center gap-2 mb-2">
        <div className="p-1.5 rounded-full bg-white/5 text-white/90">
          {icon}
        </div>
        <span className="text-[#7F7F7F] text-sm font-medium">{title}</span>
      </div>
      <div
        className="text-white text-3xl font-bold mb-3 leading-none"
        aria-label={`${title} total ${total.toLocaleString()}`}
      >
        {formatNumber(total)}
      </div>
      <div className="flex items-center gap-2 text-xs">
        <span className="inline-flex items-center gap-1 rounded-full bg-green-500/10 text-green-400 px-2 py-0.5">
          +{formatNumber(delta7d)}
          <span className="text-[#9F9F9F]">{leftLabel}</span>
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-green-500/10 text-green-400 px-2 py-0.5">
          +{formatNumber(delta30d)}
          <span className="text-[#9F9F9F]">{rightLabel}</span>
        </span>
      </div>
    </div>
  );
};

export const HeatmapStats: React.FC = () => {
  const { data, isLoading } = useGetLeaderboardStats();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <StatCard
        icon={<Users className="w-5 h-5 text-blue-400" />}
        title="Total Grinders"
        total={data?.data?.totalGrinders || 0}
        delta7d={data?.data?.activeGrinders7d || 0}
        delta30d={data?.data?.activeGrinders30d || 0}
        leftLabel="Active 7D"
        rightLabel="Active 30D"
        isLoading={isLoading}
      />
      <StatCard
        icon={<Activity className="w-5 h-5 text-purple-400" />}
        title="Total Actions"
        total={data?.data?.totalActions || 0}
        delta7d={data?.data?.totalActions7d || 0}
        delta30d={data?.data?.totalActions30d || 0}
        isLoading={isLoading}
      />
      <StatCard
        icon={<Eye className="w-5 h-5 text-orange-400" />}
        title="Total Views"
        total={data?.data?.totalViews || 0}
        delta7d={data?.data?.totalViews7d || 0}
        delta30d={data?.data?.totalViews30d || 0}
        isLoading={isLoading}
      />
    </div>
  );
};
