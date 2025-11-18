import React, { useState } from "react";
import { useGetLeaderboard } from "@/hooks/leaderboard/get-leaderboard";
import { LeaderboardSortBy } from "@/app/types";
import { GainerTable } from "./gainer-table";
import { LoserTable } from "./loser-table";
import { TreemapVisualization } from "./treemap-visualization";
import { HeatmapStats } from "./heatmap-stats";
import { HeatmapSortOption } from "./heatmap-selector";
import "./scrollbar-styles.css";

export const HeatmapDashboard: React.FC = () => {
  const [selectedOption, setSelectedOption] =
    useState<HeatmapSortOption>("score");

  // Map HeatmapSortOption to LeaderboardSortBy
  const getSortOption = (option: HeatmapSortOption): LeaderboardSortBy => {
    switch (option) {
      case "score":
        return "score";
      case "points":
        return "points";
      case "actions":
        return "actions";
      default:
        return "score";
    }
  };

  const { data, error: queryError } = useGetLeaderboard({
    sort_by: getSortOption(selectedOption),
    sort_order: "desc",
    page_size: 20,
  });

  const error = data?.status === "error" ? { message: data.error } : null;
  // const { data: statsData, isLoading: statsLoading } = useGetHeatmapStats();

  if (error || queryError) {
    return (
      <div className="bg-[rgba(255,255,255,0.03)] border border-[#FFFFFF52] rounded-lg p-6">
        <h2 className="text-white text-xl font-bold mb-4">Influence Leaders</h2>
        <div className="text-red-400 text-center py-8">
          Error loading data:{" "}
          {error?.message || queryError?.message || "Unknown error"}
        </div>
      </div>
    );
  }

  const users = data?.data?.users || [];

  return (
    <div className="w-full">
      {/* Stats Section */}
      <HeatmapStats />

      {/* Main Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full items-start">
        {/* Left Column - Stacked Tables */}
        <div className="lg:col-span-1 space-y-4">
          <GainerTable
            title="Growth Leaders"
            type="gainer"
            heatmapOption={selectedOption}
          />
          <LoserTable
            title="Growth Losers"
            type="loser"
            heatmapOption={selectedOption}
          />
        </div>

        {/* Right Column - Heatmap */}
        <div className="lg:col-span-2">
          <TreemapVisualization
            users={users}
            selectedOption={selectedOption}
            onOptionChange={setSelectedOption}
          />
        </div>
      </div>
    </div>
  );
};
