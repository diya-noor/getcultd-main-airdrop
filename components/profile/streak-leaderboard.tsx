"use client";

import { Card, CardContent, CardHeader } from "../ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Trophy, Medal, Award, Flame } from "lucide-react";
import type { StreakLeaderboardEntry } from "@/app/types";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

interface StreakLeaderboardProps {
  topStreaks: StreakLeaderboardEntry[];
  userRank: number | null;
  currentUserId?: string;
}

export function StreakLeaderboard({
  topStreaks,
  userRank,
  currentUserId,
}: StreakLeaderboardProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />;
      default:
        return null;
    }
  };

  const getRankBadge = (rank: number) => {
    if (rank <= 3) {
      return (
        <div className="flex items-center justify-center gap-2">
          {getRankIcon(rank)}
          <span className="font-bold">#{rank}</span>
        </div>
      );
    }
    return <span className="text-muted-foreground">#{rank}</span>;
  };

  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Flame className="h-5 w-5 text-orange-500" />
            Streak Leaderboard
          </h3>
          {userRank !== null && (
            <div className="text-sm text-muted-foreground">
              Your Rank:{" "}
              <span className="font-semibold text-foreground">#{userRank}</span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Rank</TableHead>
                <TableHead>User</TableHead>
                <TableHead className="text-center w-[120px]">
                  Current Streak
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {topStreaks.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} className="py-8">
                    <Empty className="border-0">
                      <EmptyHeader>
                        <EmptyTitle>No leaderboard data available</EmptyTitle>
                      </EmptyHeader>
                    </Empty>
                  </TableCell>
                </TableRow>
              ) : (
                topStreaks.map((entry) => {
                  const isCurrentUser = currentUserId === entry.userId;
                  return (
                    <TableRow
                      key={entry.userId}
                      className={
                        isCurrentUser
                          ? "bg-custom-purple/10 hover:bg-custom-purple/20"
                          : ""
                      }
                    >
                      <TableCell className="font-medium">
                        {getRankBadge(entry.rank)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span
                            className={isCurrentUser ? "font-semibold" : ""}
                          >
                            {entry.username || "Anonymous"}
                          </span>
                          {isCurrentUser && (
                            <span className="text-xs bg-custom-purple/20 text-custom-purple px-2 py-0.5 rounded-full">
                              You
                            </span>
                          )}
                          {entry.badge && (
                            <span className="text-xs bg-muted px-2 py-0.5 rounded-full">
                              {entry.badge}
                            </span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          <Flame className="h-4 w-4 text-orange-500" />
                          <span className="font-semibold">
                            {entry.currentStreak}
                          </span>
                          <span className="text-muted-foreground text-sm">
                            {entry.currentStreak === 1 ? "day" : "days"}
                          </span>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
