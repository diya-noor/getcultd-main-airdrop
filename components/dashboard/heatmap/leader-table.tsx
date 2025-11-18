import React, { useState } from "react";
import { LeaderTableProps, User, SortOption } from "./types";
import { generateAvatar } from "./utils";

interface TabbedLeaderTableProps {
  monthlyUsers: User[];
  weeklyUsers: User[];
  currentSort: SortOption;
  onSort: (sortBy: SortOption) => void;
}

export const TabbedLeaderTable: React.FC<TabbedLeaderTableProps> = ({
  monthlyUsers,
  weeklyUsers,
  currentSort,
  onSort,
}) => {
  const [activeTab, setActiveTab] = useState<"monthly" | "weekly">("monthly");

  const currentUsers = activeTab === "monthly" ? monthlyUsers : weeklyUsers;
  const currentSortBy = activeTab === "monthly" ? "month_delta" : "week_delta";

  const getSortValue = (user: User) => {
    switch (currentSortBy) {
      case "month_delta":
        return user.scoreMonthDelta || 0;
      case "week_delta":
        return user.scoreWeekDelta || 0;
      default:
        return user.score;
    }
  };

  const getSortDisplay = (user: User) => {
    switch (currentSortBy) {
      case "month_delta":
        return user.scoreMonthDelta !== null
          ? `${user.scoreMonthDelta > 0 ? "+" : ""}${user.scoreMonthDelta.toFixed(1)}`
          : "N/A";
      case "week_delta":
        return user.scoreWeekDelta !== null
          ? `${user.scoreWeekDelta > 0 ? "+" : ""}${user.scoreWeekDelta.toFixed(1)}`
          : "N/A";
      default:
        return user.score.toFixed(0);
    }
  };

  return (
    <div className="bg-[rgba(255,255,255,0.03)] border border-[#FFFFFF52] rounded-lg p-4 h-[780px] flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white text-lg font-bold">Growth Leaders</h3>
        <button
          onClick={() => onSort(currentSortBy)}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
            currentSort === currentSortBy
              ? "bg-green-500/20 text-green-400 border border-green-500/30"
              : "bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10"
          }`}
        >
          {currentSort === currentSortBy ? "Active" : "Apply"}
        </button>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-1 mb-4 bg-black/20 rounded-lg p-1">
        <button
          onClick={() => setActiveTab("monthly")}
          className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === "monthly"
              ? "bg-white/10 text-white"
              : "text-gray-400 hover:text-white hover:bg-white/5"
          }`}
        >
          Monthly Growth
        </button>
        <button
          onClick={() => setActiveTab("weekly")}
          className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === "weekly"
              ? "bg-white/10 text-white"
              : "text-gray-400 hover:text-white hover:bg-white/5"
          }`}
        >
          Weekly Growth
        </button>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/20">
        <div className="space-y-2">
          {currentUsers.map((user, index) => {
            const { color, pattern } = generateAvatar(user.twitterUserId);
            const value = getSortValue(user);
            const display = getSortDisplay(user);
            const isPositive = value > 0;
            const isNegative = value < 0;

            return (
              <div
                key={user.twitterUserId}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <div className="text-[#7F7F7F] text-sm w-6 text-right">
                  #{index + 1}
                </div>
                <div
                  className={`rounded-full ${color} w-8 h-8 flex items-center justify-center text-white font-bold text-xs shrink-0`}
                >
                  {pattern}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-white font-medium text-sm truncate">
                    {user.username ||
                      `User ${user.twitterUserId.slice(0, 6)}...`}
                  </div>
                  <div className="text-[#7F7F7F] text-xs truncate">
                    Score: {user.score.toFixed(0)}
                  </div>
                </div>
                <div
                  className={`text-sm font-bold ${
                    currentSort === currentSortBy
                      ? isPositive
                        ? "text-green-400"
                        : isNegative
                          ? "text-red-400"
                          : "text-white"
                      : "text-white/60"
                  }`}
                >
                  {display}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const LeaderTable: React.FC<LeaderTableProps> = ({
  users,
  title,
  sortBy,
  isActive,
  onSort,
}) => {
  const getSortValue = (user: User) => {
    switch (sortBy) {
      case "month_delta":
        return user.scoreMonthDelta || 0;
      case "week_delta":
        return user.scoreWeekDelta || 0;
      default:
        return user.score;
    }
  };

  const getSortDisplay = (user: User) => {
    switch (sortBy) {
      case "month_delta":
        return user.scoreMonthDelta !== null
          ? `${user.scoreMonthDelta > 0 ? "+" : ""}${user.scoreMonthDelta.toFixed(1)}`
          : "N/A";
      case "week_delta":
        return user.scoreWeekDelta !== null
          ? `${user.scoreWeekDelta > 0 ? "+" : ""}${user.scoreWeekDelta.toFixed(1)}`
          : "N/A";
      default:
        return user.score.toFixed(0);
    }
  };

  return (
    <div className="bg-[rgba(255,255,255,0.03)] border border-[#FFFFFF52] rounded-lg p-4 h-[380px] flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-white text-lg font-bold">{title}</h3>
        <button
          onClick={() => onSort(sortBy)}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
            isActive
              ? "bg-green-500/20 text-green-400 border border-green-500/30"
              : "bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10"
          }`}
        >
          {sortBy === "month_delta"
            ? "Monthly"
            : sortBy === "week_delta"
              ? "Weekly"
              : "Score"}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/20">
        <div className="space-y-2">
          {users.map((user, index) => {
            const { color, pattern } = generateAvatar(user.twitterUserId);
            const value = getSortValue(user);
            const display = getSortDisplay(user);
            const isPositive = value > 0;
            const isNegative = value < 0;

            return (
              <div
                key={user.twitterUserId}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors"
              >
                <div className="text-[#7F7F7F] text-sm w-6 text-right">
                  #{index + 1}
                </div>
                <div
                  className={`rounded-full ${color} w-8 h-8 flex items-center justify-center text-white font-bold text-xs shrink-0`}
                >
                  {pattern}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-white font-medium text-sm truncate">
                    {user.username ||
                      `User ${user.twitterUserId.slice(0, 6)}...`}
                  </div>
                  <div className="text-[#7F7F7F] text-xs truncate">
                    Score: {user.score.toFixed(0)}
                  </div>
                </div>
                <div
                  className={`text-sm font-bold ${
                    isActive
                      ? isPositive
                        ? "text-green-400"
                        : isNegative
                          ? "text-red-400"
                          : "text-white"
                      : "text-white/60"
                  }`}
                >
                  {display}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
