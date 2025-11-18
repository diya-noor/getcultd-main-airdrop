import { LeaderboardSortBy } from "@/app/types";

export interface User {
  twitterUserId: string;
  username: string | null;
  profileImageUrl: string | null;
  score: number;
  scoreMonthDelta: number;
  scoreWeekDelta: number;
  totalActions: number;
  earnedPoints: number;
  actionsMonthDelta: number;
  actionsWeekDelta: number;
  pointsWeekDelta: number;
  pointsMonthDelta: number;
}

export interface UserHeatmapProps {
  users: User[];
  sortBy: LeaderboardSortBy;
  sortOrder: "asc" | "desc";
}

export interface Tile {
  user: User;
  area: number;
  rank: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}

export interface LeaderTableProps {
  users: User[];
  title: string;
  sortBy: LeaderboardSortBy;
  isActive: boolean;
  onSort: (sortBy: LeaderboardSortBy) => void;
}

export type { LeaderboardSortBy as SortOption };
