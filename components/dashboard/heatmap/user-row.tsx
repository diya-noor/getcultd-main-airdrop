import React from "react";
import Image from "next/image";
import { User } from "./types";
import { generateAvatar } from "./utils";
import { HeatmapSortOption } from "./heatmap-selector";

interface UserRowProps {
  user: User;
  onUserClick: (username: string | null) => void;
  heatmapOption?: HeatmapSortOption;
}

export const UserRow: React.FC<UserRowProps> = ({
  user,
  onUserClick,
  heatmapOption = "score",
}) => {
  const { color, pattern } = generateAvatar(user.twitterUserId);

  // Get the display value based on heatmap option
  const getDisplayValue = () => {
    switch (heatmapOption) {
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

  // Get weekly delta based on heatmap option
  const getWeeklyDelta = () => {
    switch (heatmapOption) {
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

  // Get monthly delta based on heatmap option
  const getMonthlyDelta = () => {
    switch (heatmapOption) {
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

  return (
    <div className="flex items-center p-2 rounded-lg hover:bg-white/5 transition-colors gap-2">
      {/* Fixed User Column */}
      <div
        className={`flex items-center gap-2 shrink-0 w-36 ${user.username ? "cursor-pointer" : "cursor-default"}`}
        onClick={() => onUserClick(user.username)}
        title={user.username ? "Click to view profile on X" : undefined}
      >
        <div className="relative w-6 h-6 shrink-0">
          {user.profileImageUrl || user.username ? (
            <Image
              src={
                user.profileImageUrl || `https://unavatar.io/x/${user.username}`
              }
              alt={user.username || "User avatar"}
              width={24}
              height={24}
              className="rounded-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLElement;
                target.style.display = "none";
                const fallback = target.nextElementSibling as HTMLElement;
                if (fallback) fallback.style.display = "flex";
              }}
            />
          ) : null}
          <div
            className={`absolute inset-0 rounded-full ${color} flex items-center justify-center text-white font-bold text-xs ${user.profileImageUrl || user.username ? "hidden" : "flex"}`}
          >
            {pattern}
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-white font-medium text-xs whitespace-nowrap overflow-hidden text-ellipsis">
            {user.username || `User ${user.twitterUserId.slice(0, 6)}...`}
          </div>
        </div>
      </div>

      {/* Scrollable Data Columns */}
      <div className="flex-1 min-w-0 grid grid-cols-3 gap-4">
        {/* Dynamic Value Column */}
        <div className="text-white text-xs text-center whitespace-nowrap">
          {getDisplayValue()}
        </div>

        {/* Weekly Delta Column */}
        <div className="text-center whitespace-nowrap">
          {getWeeklyDelta() !== null && getWeeklyDelta() !== undefined ? (
            <span
              className={`text-xs font-medium ${getWeeklyDelta()! >= 0 ? "text-green-400" : "text-red-400"}`}
            >
              {getWeeklyDelta()! > 0 ? "+" : ""}
              {heatmapOption === "actions"
                ? getWeeklyDelta()!.toString()
                : getWeeklyDelta()!.toFixed(1)}
            </span>
          ) : (
            <span className="text-[#7F7F7F] text-xs">N/A</span>
          )}
        </div>

        {/* Monthly Delta Column */}
        <div className="text-center whitespace-nowrap">
          {getMonthlyDelta() !== null && getMonthlyDelta() !== undefined ? (
            <span
              className={`text-xs font-medium ${getMonthlyDelta()! >= 0 ? "text-green-400" : "text-red-400"}`}
            >
              {getMonthlyDelta()! > 0 ? "+" : ""}
              {heatmapOption === "actions"
                ? getMonthlyDelta()!.toString()
                : getMonthlyDelta()!.toFixed(1)}
            </span>
          ) : (
            <span className="text-[#7F7F7F] text-xs">N/A</span>
          )}
        </div>
      </div>
    </div>
  );
};
