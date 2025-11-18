"use client";

import React from "react";
import Image from "next/image";
import { TrendingUp, TrendingDown } from "lucide-react";
import { User } from "./types";
import { generateAvatar, getBadgeForRank } from "./utils";
import { HeatmapSortOption } from "./heatmap-selector";

interface TreemapNodeData {
  name: string;
  value?: number;
  user?: User;
  rank?: number;
  sortBy?: HeatmapSortOption;
  children?: TreemapNodeData[];
}

interface CustomTreemapNodeProps {
  node: {
    id: string;
    path: string;
    x: number;
    y: number;
    width: number;
    height: number;
    data: TreemapNodeData;
    color: string;
    borderColor: string;
  };
  animatedProps: any;
  borderWidth: number;
}

export const CustomTreemapNode: React.FC<CustomTreemapNodeProps> = ({
  node,
  animatedProps,
  borderWidth,
}) => {
  // Guard clause for missing data - skip root nodes
  if (!node.data || !node.data.user || !node.data.rank || !node.data.sortBy) {
    return null;
  }

  const { user, rank, sortBy } = node.data;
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

  const width = node.width;
  const height = node.height;
  const minDimension = Math.min(width, height);

  // Always show username and stats, just scale them appropriately
  const canShowUsername = true;
  const canShowStats = true;
  const hasStats = getMonthlyDelta() !== null || getWeeklyDelta() !== null;

  // Smart stats layout - show side by side when wide but short, or when there's plenty of space
  const shouldShowStatsSideBySide =
    (width >= 150 && height < 100) || (width >= 180 && height >= 100);

  // Determine if we should use ultra-compact mode for very small tiles
  const isUltraCompact = width < 70 || height < 55;

  // Generate varied background colors based on user data
  const getBackgroundStyle = () => {
    const userId = user.twitterUserId;
    const hash = userId
      .split("")
      .reduce((acc, char) => acc + char.charCodeAt(0), 0);

    const colorVariants = [
      {
        bg: "linear-gradient(135deg, rgba(151, 71, 255, 0.08) 0%, rgba(99, 102, 241, 0.05) 100%)",
        accent: "rgba(151, 71, 255, 0.3)",
        glow: "rgba(151, 71, 255, 0.15)",
      },
      {
        bg: "linear-gradient(135deg, rgba(59, 130, 246, 0.08) 0%, rgba(37, 99, 235, 0.05) 100%)",
        accent: "rgba(59, 130, 246, 0.3)",
        glow: "rgba(59, 130, 246, 0.15)",
      },
      {
        bg: "linear-gradient(135deg, rgba(34, 197, 94, 0.08) 0%, rgba(22, 163, 74, 0.05) 100%)",
        accent: "rgba(34, 197, 94, 0.3)",
        glow: "rgba(34, 197, 94, 0.15)",
      },
      {
        bg: "linear-gradient(135deg, rgba(251, 146, 60, 0.08) 0%, rgba(249, 115, 22, 0.05) 100%)",
        accent: "rgba(251, 146, 60, 0.3)",
        glow: "rgba(251, 146, 60, 0.15)",
      },
      {
        bg: "linear-gradient(135deg, rgba(236, 72, 153, 0.08) 0%, rgba(219, 39, 119, 0.05) 100%)",
        accent: "rgba(236, 72, 153, 0.3)",
        glow: "rgba(236, 72, 153, 0.15)",
      },
      {
        bg: "linear-gradient(135deg, rgba(20, 184, 166, 0.08) 0%, rgba(13, 148, 136, 0.05) 100%)",
        accent: "rgba(20, 184, 166, 0.3)",
        glow: "rgba(20, 184, 166, 0.15)",
      },
    ];

    return colorVariants[hash % colorVariants.length];
  };

  const bgStyle = getBackgroundStyle();

  return (
    <div
      className={`absolute overflow-hidden ${user.username ? "cursor-pointer" : "cursor-default"}`}
      style={{
        left: `${node.x}px`,
        top: `${node.y}px`,
        width: `${node.width}px`,
        height: `${node.height}px`,
        padding: `clamp(3px, ${minDimension * 0.08}px, 14px)`,
        background: `linear-gradient(to bottom, rgba(255,255,255,0.05), rgba(255,255,255,0.02)), ${bgStyle.bg}`,
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        borderRadius: `clamp(3px, ${minDimension * 0.05}px, 8px)`,
        boxShadow: `
              0 1px 2px rgba(0, 0, 0, 0.3),
              inset 0 1px 0 rgba(255, 255, 255, 0.05),
              0 0 0 1px rgba(0, 0, 0, 0.1),
              0 4px 12px ${bgStyle.glow}
            `,
      }}
      title={user.username ? "Click to view profile on X" : undefined}
      onClick={handleTileClick}
    >
      {/* Subtle gradient overlays */}
      <div
        className="absolute inset-0 bg-linear-to-br from-white/3 via-transparent to-black/20 pointer-events-none"
        style={{
          borderRadius: `clamp(3px, ${minDimension * 0.05}px, 8px)`,
        }}
      />
      <div
        className="absolute top-0 right-0 w-1/2 h-1/2 opacity-30 pointer-events-none blur-2xl"
        style={{
          background: `radial-gradient(circle at top right, ${bgStyle.glow}, transparent 70%)`,
        }}
      />

      {badge && (
        <div
          className="absolute flex items-center justify-center z-20"
          style={{
            top: `clamp(2px, ${minDimension * 0.02}px, 8px)`,
            right: `clamp(2px, ${minDimension * 0.02}px, 8px)`,
            fontSize: `clamp(0.875rem, ${minDimension * 0.18}px, 2.25rem)`,
          }}
        >
          {badge.emoji}
        </div>
      )}

      <div className="relative z-10 flex flex-col h-full">
        <div
          className="flex items-center"
          style={{
            gap: `clamp(2px, ${minDimension * 0.02}px, 8px)`,
            marginBottom: `clamp(2px, ${minDimension * 0.01}px, 4px)`,
          }}
        >
          <div
            className="relative shrink-0 rounded-full"
            style={{
              width: `clamp(16px, ${minDimension * 0.25}px, 44px)`,
              height: `clamp(16px, ${minDimension * 0.25}px, 44px)`,
              boxShadow: `
                    0 2px 8px rgba(0, 0, 0, 0.3),
                    0 0 0 2px rgba(255, 255, 255, 0.1),
                    inset 0 1px 2px rgba(255, 255, 255, 0.1)
                  `,
            }}
          >
            {user.profileImageUrl || user.username ? (
              <Image
                src={
                  user.profileImageUrl ||
                  `https://unavatar.io/x/${user.username}`
                }
                alt={user.username || "User avatar"}
                width={44}
                height={44}
                className="rounded-full object-cover"
                style={{
                  width: `clamp(16px, ${minDimension * 0.25}px, 44px)`,
                  height: `clamp(16px, ${minDimension * 0.25}px, 44px)`,
                }}
                onError={(e) => {
                  const target = e.target as HTMLElement;
                  target.style.display = "none";
                  const fallback = target.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = "flex";
                }}
              />
            ) : null}
            <div
              className={`absolute inset-0 rounded-full ${color} flex items-center justify-center text-white font-bold shadow-inner ${user.profileImageUrl || user.username ? "hidden" : "flex"}`}
              style={{
                fontSize: `clamp(6px, ${minDimension * 0.1}px, 18px)`,
                boxShadow: "inset 0 2px 4px rgba(0, 0, 0, 0.2)",
              }}
            >
              {pattern}
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <div
              className="text-white font-bold leading-tight"
              style={{
                fontSize: `clamp(10px, ${minDimension * 0.12}px, 20px)`,
              }}
            >
              #{rank}
            </div>
            {canShowUsername && (
              <div
                className="text-[#7F7F7F] truncate leading-tight"
                style={{
                  fontSize: `clamp(8px, ${minDimension * 0.08}px, 12px)`,
                }}
              >
                {isUltraCompact
                  ? user.username
                    ? `@${user.username.slice(0, 8)}${user.username.length > 8 ? ".." : ""}`
                    : `#${user.twitterUserId.slice(0, 4)}`
                  : user.username || `${user.twitterUserId.slice(0, 6)}...`}
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-center">
          <div
            className="text-white font-bold leading-tight"
            style={{
              fontSize: `clamp(10px, ${minDimension * 0.25}px, 48px)`,
              marginBottom: hasStats ? "2px" : "0",
              textShadow:
                "0 2px 4px rgba(0, 0, 0, 0.3), 0 1px 2px rgba(0, 0, 0, 0.2)",
            }}
          >
            {isUltraCompact && getDisplayValue().length > 6
              ? `${getDisplayValue().slice(0, 5)}..`
              : getDisplayValue()}
          </div>

          {hasStats && shouldShowStatsSideBySide ? (
            <div
              className="flex items-center mt-0.5 overflow-hidden flex-wrap"
              style={{
                gap: `clamp(0px, ${minDimension * 0.01}px, 4px)`,
              }}
            >
              {getMonthlyDelta() !== null && getMonthlyDelta() !== 0 && (
                <div
                  className={`flex items-center gap-0.5 leading-tight shrink-0 ${getMonthlyDelta()! > 0 ? "text-green-400" : "text-red-400"} rounded-full font-medium`}
                  style={{
                    fontSize: `clamp(7px, ${minDimension * 0.065}px, 12px)`,
                    padding: isUltraCompact ? "0 2px" : "2px 6px",
                    background:
                      getMonthlyDelta()! > 0
                        ? "linear-gradient(135deg, rgba(34, 197, 94, 0.15), rgba(22, 163, 74, 0.1))"
                        : "linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(220, 38, 38, 0.1))",
                    boxShadow: `0 1px 3px rgba(0, 0, 0, 0.2), inset 0 1px 0 ${getMonthlyDelta()! > 0 ? "rgba(34, 197, 94, 0.1)" : "rgba(239, 68, 68, 0.1)"}`,
                    border: `1px solid ${getMonthlyDelta()! > 0 ? "rgba(34, 197, 94, 0.2)" : "rgba(239, 68, 68, 0.2)"}`,
                  }}
                >
                  {!isUltraCompact &&
                    (getMonthlyDelta()! > 0 ? (
                      <TrendingUp className="w-2 h-2" />
                    ) : (
                      <TrendingDown className="w-2 h-2" />
                    ))}
                  <span className="text-nowrap">
                    {getMonthlyDelta()! > 0 ? "+" : "-"}
                    {sortBy === "actions"
                      ? Math.abs(getMonthlyDelta()!).toString()
                      : Math.abs(getMonthlyDelta()!).toFixed(
                          isUltraCompact ? 0 : 1,
                        )}
                    {isUltraCompact ? "m" : " mo"}
                  </span>
                </div>
              )}
              {getWeeklyDelta() !== null && getWeeklyDelta() !== 0 && (
                <div
                  className={`flex items-center gap-0.5 leading-tight shrink-0 ${getWeeklyDelta()! > 0 ? "text-green-400" : "text-red-400"} rounded-full font-medium`}
                  style={{
                    fontSize: `clamp(7px, ${minDimension * 0.065}px, 12px)`,
                    padding: isUltraCompact ? "0 2px" : "2px 6px",
                    background:
                      getWeeklyDelta()! > 0
                        ? "linear-gradient(135deg, rgba(34, 197, 94, 0.15), rgba(22, 163, 74, 0.1))"
                        : "linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(220, 38, 38, 0.1))",
                    boxShadow: `0 1px 3px rgba(0, 0, 0, 0.2), inset 0 1px 0 ${getWeeklyDelta()! > 0 ? "rgba(34, 197, 94, 0.1)" : "rgba(239, 68, 68, 0.1)"}`,
                    border: `1px solid ${getWeeklyDelta()! > 0 ? "rgba(34, 197, 94, 0.2)" : "rgba(239, 68, 68, 0.2)"}`,
                  }}
                >
                  {!isUltraCompact &&
                    (getWeeklyDelta()! > 0 ? (
                      <TrendingUp className="w-2 h-2" />
                    ) : (
                      <TrendingDown className="w-2 h-2" />
                    ))}
                  <span className="text-nowrap">
                    {getWeeklyDelta()! > 0 ? "+" : "-"}
                    {sortBy === "actions"
                      ? Math.abs(getWeeklyDelta()!).toString()
                      : Math.abs(getWeeklyDelta()!).toFixed(
                          isUltraCompact ? 0 : 1,
                        )}
                    {isUltraCompact ? "w" : " wk"}
                  </span>
                </div>
              )}
            </div>
          ) : hasStats ? (
            <div
              className="mt-0.5 overflow-hidden"
              style={{
                gap: "2px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {getMonthlyDelta() !== null && getMonthlyDelta() !== 0 && (
                <div
                  className={`flex items-center leading-tight ${getMonthlyDelta()! > 0 ? "text-green-400" : "text-red-400"} rounded-full font-medium w-fit`}
                  style={{
                    fontSize: `clamp(7px, ${minDimension * 0.065}px, 12px)`,
                    padding: isUltraCompact ? "0 2px" : "2px 6px",
                    gap: isUltraCompact ? "0" : "2px",
                    background:
                      getMonthlyDelta()! > 0
                        ? "linear-gradient(135deg, rgba(34, 197, 94, 0.15), rgba(22, 163, 74, 0.1))"
                        : "linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(220, 38, 38, 0.1))",
                    boxShadow: `0 1px 3px rgba(0, 0, 0, 0.2), inset 0 1px 0 ${getMonthlyDelta()! > 0 ? "rgba(34, 197, 94, 0.1)" : "rgba(239, 68, 68, 0.1)"}`,
                    border: `1px solid ${getMonthlyDelta()! > 0 ? "rgba(34, 197, 94, 0.2)" : "rgba(239, 68, 68, 0.2)"}`,
                  }}
                >
                  {!isUltraCompact &&
                    (getMonthlyDelta()! > 0 ? (
                      <TrendingUp className="w-2.5 h-2.5 shrink-0" />
                    ) : (
                      <TrendingDown className="w-2.5 h-2.5 shrink-0" />
                    ))}
                  <span className="text-nowrap">
                    {getMonthlyDelta()! > 0 ? "+" : "-"}
                    {sortBy === "actions"
                      ? Math.abs(getMonthlyDelta()!).toString()
                      : Math.abs(getMonthlyDelta()!).toFixed(
                          isUltraCompact ? 0 : 1,
                        )}
                    {isUltraCompact ? "m" : " mo"}
                  </span>
                </div>
              )}
              {getWeeklyDelta() !== null && getWeeklyDelta() !== 0 && (
                <div
                  className={`flex items-center leading-tight ${getWeeklyDelta()! > 0 ? "text-green-400" : "text-red-400"} rounded-full font-medium w-fit`}
                  style={{
                    fontSize: `clamp(7px, ${minDimension * 0.065}px, 12px)`,
                    padding: isUltraCompact ? "0 2px" : "2px 6px",
                    gap: isUltraCompact ? "0" : "2px",
                    background:
                      getWeeklyDelta()! > 0
                        ? "linear-gradient(135deg, rgba(34, 197, 94, 0.15), rgba(22, 163, 74, 0.1))"
                        : "linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(220, 38, 38, 0.1))",
                    boxShadow: `0 1px 3px rgba(0, 0, 0, 0.2), inset 0 1px 0 ${getWeeklyDelta()! > 0 ? "rgba(34, 197, 94, 0.1)" : "rgba(239, 68, 68, 0.1)"}`,
                    border: `1px solid ${getWeeklyDelta()! > 0 ? "rgba(34, 197, 94, 0.2)" : "rgba(239, 68, 68, 0.2)"}`,
                  }}
                >
                  {!isUltraCompact &&
                    (getWeeklyDelta()! > 0 ? (
                      <TrendingUp className="w-2.5 h-2.5 shrink-0" />
                    ) : (
                      <TrendingDown className="w-2.5 h-2.5 shrink-0" />
                    ))}
                  <span className="text-nowrap">
                    {getWeeklyDelta()! > 0 ? "+" : "-"}
                    {sortBy === "actions"
                      ? Math.abs(getWeeklyDelta()!).toString()
                      : Math.abs(getWeeklyDelta()!).toFixed(
                          isUltraCompact ? 0 : 1,
                        )}
                    {isUltraCompact ? "w" : " wk"}
                  </span>
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
