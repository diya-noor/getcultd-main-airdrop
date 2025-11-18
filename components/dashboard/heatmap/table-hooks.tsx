import React from "react";
import { User } from "./types";
import { SortField, SortOrder } from "./table-types";
import { HeatmapSortOption } from "./heatmap-selector";

interface ApiResponse {
  data?: {
    users?: User[];
  };
  error?: Error;
}

export const useCombinedUserData = (
  weeklyData: ApiResponse | undefined,
  monthlyData: ApiResponse | undefined,
) => {
  return React.useMemo(() => {
    const weeklyUsers = weeklyData?.data?.users || [];
    const monthlyUsers = monthlyData?.data?.users || [];

    // Create a map to merge users by twitterUserId
    const userMap = new Map();

    weeklyUsers.forEach((user: User) => {
      userMap.set(user.twitterUserId, { ...user });
    });

    monthlyUsers.forEach((user: User) => {
      if (userMap.has(user.twitterUserId)) {
        // Update existing user with monthly data
        const existing = userMap.get(user.twitterUserId);
        userMap.set(user.twitterUserId, {
          ...existing,
          scoreMonthDelta: user.scoreMonthDelta,
        });
      } else {
        // Add new user
        userMap.set(user.twitterUserId, { ...user });
      }
    });

    return Array.from(userMap.values());
  }, [weeklyData, monthlyData]);
};

export const useSortedUsers = (
  users: User[],
  sortField: SortField,
  sortOrder: SortOrder,
  heatmapOption?: HeatmapSortOption,
) => {
  return React.useMemo(() => {
    if (!sortField) return users; // No sorting, use API response as is

    return [...users].sort((a, b) => {
      let aValue: number;
      let bValue: number;

      switch (sortField) {
        case "score":
          aValue = a.score ?? 0;
          bValue = b.score ?? 0;
          break;
        case "points":
          aValue = a.earnedPoints ?? 0;
          bValue = b.earnedPoints ?? 0;
          break;
        case "actions":
          aValue = a.totalActions ?? 0;
          bValue = b.totalActions ?? 0;
          break;
        case "weeklyDelta":
          // Get the appropriate weekly delta based on heatmap option
          switch (heatmapOption) {
            case "score":
              aValue = a.scoreWeekDelta ?? 0;
              bValue = b.scoreWeekDelta ?? 0;
              break;
            case "points":
              aValue = a.pointsWeekDelta ?? 0;
              bValue = b.pointsWeekDelta ?? 0;
              break;
            case "actions":
              aValue = a.actionsWeekDelta ?? 0;
              bValue = b.actionsWeekDelta ?? 0;
              break;
            default:
              aValue = a.scoreWeekDelta ?? 0;
              bValue = b.scoreWeekDelta ?? 0;
          }
          break;
        case "monthlyDelta":
          // Get the appropriate monthly delta based on heatmap option
          switch (heatmapOption) {
            case "score":
              aValue = a.scoreMonthDelta ?? 0;
              bValue = b.scoreMonthDelta ?? 0;
              break;
            case "points":
              aValue = a.pointsMonthDelta ?? 0;
              bValue = b.pointsMonthDelta ?? 0;
              break;
            case "actions":
              aValue = a.actionsMonthDelta ?? 0;
              bValue = b.actionsMonthDelta ?? 0;
              break;
            default:
              aValue = a.scoreMonthDelta ?? 0;
              bValue = b.scoreMonthDelta ?? 0;
          }
          break;
        default:
          return 0;
      }

      // Handle equal values to ensure stable sort
      if (aValue === bValue) return 0;

      return sortOrder === "desc" ? bValue - aValue : aValue - bValue;
    });
  }, [users, sortField, sortOrder, heatmapOption]);
};
