import React from "react";
import Image from "next/image";
import { TrendingUp, TrendingDown } from "lucide-react";
import { User } from "./types";
import { generateAvatar, getBadgeForRank } from "./utils";
import { HeatmapSortOption } from "./heatmap-selector";

interface UserTileProps {
  user: User;
  width: number;
  height: number;
  rank: number;
  sortBy?: HeatmapSortOption;
}

export const UserTile: React.FC<UserTileProps> = ({
  user,
  width,
  height,
  rank,
  sortBy = "score",
}) => {
  const { color, pattern } = generateAvatar(user.twitterUserId);
  const badge = getBadgeForRank(rank);

  // Get display value based on sorting option
  const getDisplayValue = () => {
    switch (sortBy) {
      case "score":
        return user.score.toFixed(0);
      case "points":
        return user.earnedPoints.toLocaleString();
      case "actions":
        return user.totalActions.toString();
      default:
        return user.score.toFixed(0);
    }
  };

  // Get weekly delta based on sort option
  const getWeeklyDelta = () => {
    switch (sortBy) {
      case "score":
        return user.scoreWeekDelta;
      case "points":
        return user.pointsWeekDelta;
      case "actions":
        return user.actionsWeekDelta;
      default:
        return user.scoreWeekDelta;
    }
  };

  // Get monthly delta based on sort option
  const getMonthlyDelta = () => {
    switch (sortBy) {
      case "score":
        return user.scoreMonthDelta;
      case "points":
        return user.pointsMonthDelta;
      case "actions":
        return user.actionsMonthDelta;
      default:
        return user.scoreMonthDelta;
    }
  };

  // Handle click to open X profile
  const handleTileClick = () => {
    if (user.username) {
      window.open(
        `https://x.com/${user.username}`,
        "_blank",
        "noopener,noreferrer",
      );
    }
  };

  const isSmall = width < 140 || height < 100;
  const isMedium = width < 180 || height < 140;

  // Smart stats layout - prevent vertical overflow by prioritizing horizontal when height is limited
  const minHeightForVerticalStats = 120; // Minimum height needed for vertical stats
  const minWidthForHorizontalStats = 160; // Minimum width needed for horizontal stats

  const shouldShowStatsSideBySide =
    (width >= minWidthForHorizontalStats &&
      height < minHeightForVerticalStats) || // Force horizontal if too short
    (width >= 200 && height >= minHeightForVerticalStats); // Or use horizontal if plenty of width

  const hasStats = getMonthlyDelta() !== null || getWeeklyDelta() !== null;

  // Generate varied background colors based on user data
  const getBackgroundGradient = () => {
    const userId = user.twitterUserId;
    const hash = userId
      .split("")
      .reduce((acc, char) => acc + char.charCodeAt(0), 0);

    const colorVariants = [
      // Purple-based gradients
      `linear-gradient(135deg, 
        rgba(151, 71, 255, 0.12) 0%, 
        rgba(255, 255, 255, 0.03) 25%, 
        rgba(45, 255, 181, 0.06) 50%, 
        rgba(255, 255, 255, 0.02) 75%, 
        rgba(0, 0, 0, 0.25) 100%)`,
      // Blue-based gradients
      `linear-gradient(135deg, 
        rgba(59, 130, 246, 0.12) 0%, 
        rgba(255, 255, 255, 0.03) 25%, 
        rgba(14, 165, 233, 0.08) 50%, 
        rgba(255, 255, 255, 0.02) 75%, 
        rgba(0, 0, 0, 0.25) 100%)`,
      // Green-based gradients
      `linear-gradient(135deg, 
        rgba(34, 197, 94, 0.12) 0%, 
        rgba(255, 255, 255, 0.03) 25%, 
        rgba(16, 185, 129, 0.08) 50%, 
        rgba(255, 255, 255, 0.02) 75%, 
        rgba(0, 0, 0, 0.25) 100%)`,
      // Orange-based gradients
      `linear-gradient(135deg, 
        rgba(251, 146, 60, 0.12) 0%, 
        rgba(255, 255, 255, 0.03) 25%, 
        rgba(245, 101, 101, 0.08) 50%, 
        rgba(255, 255, 255, 0.02) 75%, 
        rgba(0, 0, 0, 0.25) 100%)`,
      // Pink-based gradients
      `linear-gradient(135deg, 
        rgba(236, 72, 153, 0.12) 0%, 
        rgba(255, 255, 255, 0.03) 25%, 
        rgba(168, 85, 247, 0.08) 50%, 
        rgba(255, 255, 255, 0.02) 75%, 
        rgba(0, 0, 0, 0.25) 100%)`,
      // Teal-based gradients
      `linear-gradient(135deg, 
        rgba(20, 184, 166, 0.12) 0%, 
        rgba(255, 255, 255, 0.03) 25%, 
        rgba(6, 182, 212, 0.08) 50%, 
        rgba(255, 255, 255, 0.02) 75%, 
        rgba(0, 0, 0, 0.25) 100%)`,
    ];

    return colorVariants[hash % colorVariants.length];
  };

  const backgroundGradient = getBackgroundGradient();

  return (
    <div
      className={`absolute inset-0 overflow-hidden hover:bg-[rgba(255,255,255,0.08)] transition-all duration-200 border-r border-b border-[#FFFFFF52] ${user.username ? "cursor-pointer" : "cursor-default"}`}
      style={{
        padding: isSmall ? "6px" : isMedium ? "8px" : "12px",
        background: backgroundGradient,
        boxShadow:
          "inset 0 0 20px rgba(34, 197, 94, 0.1), 0 0 20px rgba(34, 197, 94, 0.05)",
      }}
      title="Click to view profile on X"
      onClick={handleTileClick}
    >
      <div className="absolute inset-0 bg-linear-to-br from-white/5 via-transparent to-black/30"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(151,71,255,0.15),transparent_50%)] opacity-60"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(34,197,94,0.1),transparent_50%)] opacity-40"></div>

      {badge && (
        <div
          className={`absolute top-1 right-1 ${badge.bg} rounded-full w-6 h-6 flex items-center justify-center text-sm z-20`}
        >
          {badge.emoji}
        </div>
      )}

      <div className="relative z-10 flex flex-col h-full">
        {/* Header with avatar and rank */}
        <div className="flex items-center gap-2 mb-2">
          <div
            className="relative shrink-0"
            style={{
              width: isSmall ? "24px" : isMedium ? "32px" : "40px",
              height: isSmall ? "24px" : isMedium ? "32px" : "40px",
            }}
          >
            {user.profileImageUrl || user.username ? (
              <Image
                src={
                  user.profileImageUrl ||
                  `https://unavatar.io/x/${user.username}`
                }
                alt={user.username || "User avatar"}
                width={isSmall ? 24 : isMedium ? 32 : 40}
                height={isSmall ? 24 : isMedium ? 32 : 40}
                className="rounded-full object-cover"
                onError={(e) => {
                  // Fallback to generated avatar on error
                  const target = e.target as HTMLElement;
                  target.style.display = "none";
                  const fallback = target.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = "flex";
                }}
              />
            ) : null}
            <div
              className={`absolute inset-0 rounded-full ${color} flex items-center justify-center text-white font-bold ${user.profileImageUrl || user.username ? "hidden" : "flex"}`}
              style={{
                fontSize: isSmall ? "8px" : isMedium ? "12px" : "16px",
              }}
            >
              {pattern}
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <div
              className={`text-white font-bold ${isSmall ? "text-sm" : isMedium ? "text-base" : "text-lg"}`}
            >
              #{rank}
            </div>
            {!isSmall && (
              <div
                className={`text-[#7F7F7F] ${isSmall ? "text-xs" : "text-sm"} truncate`}
              >
                {user.username || `${user.twitterUserId.slice(0, 6)}...`}
              </div>
            )}
          </div>
        </div>

        {/* Score and stats layout */}
        <div className="flex-1 flex flex-col justify-center">
          <div
            className={`text-white font-bold ${isSmall ? "text-sm" : isMedium ? "text-lg" : "text-2xl"} mb-1`}
          >
            {getDisplayValue()}
          </div>

          {/* Stats always shown - positioned dynamically based on space */}
          {shouldShowStatsSideBySide && hasStats ? (
            <div className="flex items-center gap-1 mt-1 overflow-hidden">
              {getMonthlyDelta() !== null && (
                <div
                  className={`text-xs flex items-center gap-0.5 ${getMonthlyDelta()! > 0 ? "text-green-400" : "text-red-400"} leading-tight shrink-0`}
                >
                  {getMonthlyDelta()! > 0 ? (
                    <TrendingUp className="w-2.5 h-2.5" />
                  ) : (
                    <TrendingDown className="w-2.5 h-2.5" />
                  )}
                  <span className="text-nowrap text-xs">
                    {sortBy === "actions"
                      ? Math.abs(getMonthlyDelta()!).toString()
                      : Math.abs(getMonthlyDelta()!).toFixed(1)}{" "}
                    mo
                  </span>
                </div>
              )}
              {getWeeklyDelta() !== null && (
                <div
                  className={`text-xs flex items-center gap-0.5 ${getWeeklyDelta()! > 0 ? "text-green-400" : "text-red-400"} leading-tight shrink-0`}
                >
                  {getWeeklyDelta()! > 0 ? (
                    <TrendingUp className="w-2.5 h-2.5" />
                  ) : (
                    <TrendingDown className="w-2.5 h-2.5" />
                  )}
                  <span className="text-nowrap text-xs">
                    {sortBy === "actions"
                      ? Math.abs(getWeeklyDelta()!).toString()
                      : Math.abs(getWeeklyDelta()!).toFixed(1)}{" "}
                    wk
                  </span>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-0.5 mt-1 overflow-hidden">
              {getMonthlyDelta() !== null && (
                <div
                  className={`text-xs flex items-center gap-1 ${getMonthlyDelta()! > 0 ? "text-green-400" : "text-red-400"} leading-tight`}
                >
                  {getMonthlyDelta()! > 0 ? (
                    <TrendingUp className="w-3 h-3 shrink-0" />
                  ) : (
                    <TrendingDown className="w-3 h-3 shrink-0" />
                  )}
                  <span className="text-nowrap">
                    {sortBy === "actions"
                      ? Math.abs(getMonthlyDelta()!).toString()
                      : Math.abs(getMonthlyDelta()!).toFixed(1)}{" "}
                    mo
                  </span>
                </div>
              )}
              {getWeeklyDelta() !== null && (
                <div
                  className={`text-xs flex items-center gap-1 ${getWeeklyDelta()! > 0 ? "text-green-400" : "text-red-400"} leading-tight`}
                >
                  {getWeeklyDelta()! > 0 ? (
                    <TrendingUp className="w-3 h-3 shrink-0" />
                  ) : (
                    <TrendingDown className="w-3 h-3 shrink-0" />
                  )}
                  <span className="text-nowrap">
                    {sortBy === "actions"
                      ? Math.abs(getWeeklyDelta()!).toString()
                      : Math.abs(getWeeklyDelta()!).toFixed(1)}{" "}
                    wk
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
