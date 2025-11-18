"use client";

import React from "react";
import { Users, Award, TrendingUp, Grid } from "lucide-react";
import { TimeWindow } from "./types";
import { useGetMindshareStats } from "@/hooks/get-mindshare-stats";
import { Skeleton } from "@/components/ui/skeleton";

const StatCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  value: string;
  subtitle?: string;
  isLoading?: boolean;
}> = ({ icon, title, value, subtitle, isLoading }) => {
  if (isLoading) {
    return (
      <div className="bg-[rgba(255,255,255,0.03)] border border-[#FFFFFF52] rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2">
          <Skeleton className="w-5 h-5 bg-white/10" />
          <Skeleton className="h-4 w-20 bg-white/10" />
        </div>
        <Skeleton className="h-6 bg-white/10 mb-2" />
        {subtitle && <Skeleton className="h-3 w-24 bg-white/10" />}
      </div>
    );
  }

  return (
    <div className="bg-[rgba(255,255,255,0.03)] border border-[#FFFFFF52] rounded-lg p-4 transition-colors hover:border-[#FFFFFF80]">
      <div className="flex items-center gap-2 mb-2">
        <div className="p-1.5 rounded-full bg-white/5 text-white/90">
          {icon}
        </div>
        <span className="text-[#7F7F7F] text-sm font-medium">{title}</span>
      </div>
      <div className="text-white text-3xl font-bold mb-1 leading-none">
        {value}
      </div>
      {subtitle && <div className="text-xs text-white/60">{subtitle}</div>}
    </div>
  );
};

interface MindshareStatsProps {
  timeWindow: TimeWindow;
}

export const MindshareStats: React.FC<MindshareStatsProps> = ({
  timeWindow,
}) => {
  const { data, isLoading } = useGetMindshareStats(timeWindow);

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toLocaleString();
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <StatCard
        icon={<Users className="w-5 h-5 text-blue-400" />}
        title="Total Contributors"
        value={data ? formatNumber(data.totalContributors) : "-"}
        subtitle={data ? `${data.timeWindow} window` : ""}
        isLoading={isLoading}
      />
      <StatCard
        icon={<Grid className="w-5 h-5 text-orange-400" />}
        title="Total Projects"
        value={data ? formatNumber(data.totalProjects) : "-"}
        subtitle={data ? `${data.timeWindow} window` : ""}
        isLoading={isLoading}
      />
      <StatCard
        icon={<Award className="w-5 h-5 text-purple-400" />}
        title="Total Reward Points"
        value={data ? formatNumber(Math.round(data.totalRewardPoints)) : "-"}
        subtitle={data ? `${data.timeWindow} window` : ""}
        isLoading={isLoading}
      />
      <StatCard
        icon={<TrendingUp className="w-5 h-5 text-green-400" />}
        title="Avg Attention/Contributor"
        value={data ? data.averageAttentionPerContributor.toFixed(3) : "-"}
        subtitle="Normalized score"
        isLoading={isLoading}
      />
    </div>
  );
};
