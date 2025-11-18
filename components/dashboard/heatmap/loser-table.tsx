import React, { useMemo } from "react";
import { TrendingDown, ArrowUp, ArrowDown } from "lucide-react";
import Image from "next/image";
import { useGetLeaderboard } from "@/hooks/leaderboard/get-leaderboard";
import { LeaderboardSortBy, type LeaderboardUser } from "@/app/types";
import { TableProps } from "./table-types";
import "./scrollbar-styles.css";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { HeatmapSortOption } from "./heatmap-selector";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper,
  type SortingState,
} from "@tanstack/react-table";
import { generateAvatar } from "./utils";
import { Skeleton } from "@/components/ui/skeleton";

interface ExtendedTableProps extends TableProps {
  heatmapOption?: HeatmapSortOption;
}

const columnHelper = createColumnHelper<LeaderboardUser>();

export const LoserTable: React.FC<ExtendedTableProps> = ({
  title,
  heatmapOption = "score",
}) => {
  const [sorting, setSorting] = React.useState<SortingState>([]);

  // Map HeatmapSortOption to LeaderboardSortBy for API calls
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

  // Use the leaderboard data with selected sorting for bottom performers
  const { data: leaderboardData, isLoading: leaderboardLoading } =
    useGetLeaderboard({
      sort_by: getSortOption(heatmapOption),
      sort_order: "asc",
      page_size: 20,
    });

  // Get bottom performers based on selected criteria
  const leaderboardUsers = leaderboardData?.data?.users || [];

  const getColumnTitle = (option: HeatmapSortOption) => {
    switch (option) {
      case "score":
        return "Grinder Level";
      case "points":
        return "Grind Score";
      case "actions":
        return "Grind Actions";
      default:
        return "Grind Score";
    }
  };

  const columns = useMemo(
    () => {
      const getDisplayValue = (user: LeaderboardUser) => {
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

      const getWeeklyDelta = (user: LeaderboardUser) => {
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

      const getMonthlyDelta = (user: LeaderboardUser) => {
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

      return [
      columnHelper.accessor("username", {
        header: "User",
        cell: (info) => {
          const user = info.row.original;
          const { color, pattern } = generateAvatar(user.twitterUserId);
          const handleClick = () => {
            if (user.username) {
              window.open(
                `https://x.com/${user.username}`,
                "_blank",
                "noopener,noreferrer",
              );
            }
          };

          return (
            <div
              className={`flex items-center gap-2 ${
                user.username ? "cursor-pointer" : "cursor-default"
              }`}
              onClick={handleClick}
              title={user.username ? "Click to view profile on X" : undefined}
            >
              <div className="relative w-6 h-6 shrink-0">
                {user.profileImageUrl || user.username ? (
                  <Image
                    src={
                      user.profileImageUrl ||
                      `https://unavatar.io/x/${user.username}`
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
                  className={`absolute inset-0 rounded-full ${color} flex items-center justify-center text-white font-bold text-xs ${
                    user.profileImageUrl || user.username ? "hidden" : "flex"
                  }`}
                >
                  {pattern}
                </div>
              </div>
              <div className="min-w-0 flex-1 max-w-[120px]">
                <div
                  className="text-white font-medium text-sm truncate"
                  title={
                    user.username || `User ${user.twitterUserId.slice(0, 6)}...`
                  }
                >
                  {user.username || `User ${user.twitterUserId.slice(0, 6)}...`}
                </div>
              </div>
            </div>
          );
        },
      }),
      columnHelper.accessor((row) => getDisplayValue(row), {
        id: "mainValue",
        header: getColumnTitle(heatmapOption),
        cell: (info) => (
          <div className="text-white font-semibold text-right">
            {info.getValue()}
          </div>
        ),
      }),
      columnHelper.accessor((row) => getWeeklyDelta(row), {
        id: "weeklyDelta",
        header: "Weekly Δ",
        cell: (info) => {
          const value = info.getValue();
          if (value === null || value === undefined) {
            return <div className="text-[#7F7F7F] text-right">N/A</div>;
          }
          const isPositive = value >= 0;
          return (
            <div
              className={`flex items-center gap-1 font-semibold justify-end ${
                isPositive ? "text-green-400" : "text-red-400"
              }`}
            >
              {isPositive ? (
                <ArrowUp className="w-3 h-3" />
              ) : (
                <ArrowDown className="w-3 h-3" />
              )}
              {isPositive ? "+" : ""}
              {heatmapOption === "actions"
                ? value.toString()
                : value.toFixed(1)}
            </div>
          );
        },
      }),
      columnHelper.accessor((row) => getMonthlyDelta(row), {
        id: "monthlyDelta",
        header: "Monthly Δ",
        cell: (info) => {
          const value = info.getValue();
          if (value === null || value === undefined) {
            return <div className="text-[#7F7F7F] text-right">N/A</div>;
          }
          const isPositive = value >= 0;
          return (
            <div
              className={`flex items-center gap-1 font-semibold justify-end ${
                isPositive ? "text-green-400" : "text-red-400"
              }`}
            >
              {isPositive ? (
                <ArrowUp className="w-3 h-3" />
              ) : (
                <ArrowDown className="w-3 h-3" />
              )}
              {isPositive ? "+" : ""}
              {heatmapOption === "actions"
                ? value.toString()
                : value.toFixed(1)}
            </div>
          );
        },
      }),
      ];
    },
    [heatmapOption],
  );

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: leaderboardUsers,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const isLoading = leaderboardLoading;
  const error =
    leaderboardData?.status === "error"
      ? { message: leaderboardData.error }
      : null;

  if (isLoading) {
    return (
      <div className="w-full">
        <div className="flex items-center gap-2 mb-4">
          <TrendingDown className="w-4 h-4 sm:w-5 sm:h-5 text-red-400" />
          <h3 className="text-white text-base sm:text-lg font-bold">{title}</h3>
        </div>
        <div
          className="relative overflow-hidden rounded-xl p-4 h-[380px] flex flex-col min-h-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.05), rgba(255,255,255,0.02)), linear-gradient(135deg, rgba(239, 68, 68, 0.05), rgba(220, 38, 38, 0.02))",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            boxShadow:
              "0 1px 2px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 4px 12px rgba(239, 68, 68, 0.08)",
          }}
        >
          <Skeleton className="h-6 bg-white/10 mb-4" />
          <ScrollArea className="flex-1 min-h-0">
            <div className="space-y-3 pr-1">
              {[...Array(8)].map((_, i) => (
                <Skeleton key={i} className="h-12 bg-white/5" />
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full">
        <div className="flex items-center gap-2 mb-4">
          <TrendingDown className="w-4 h-4 sm:w-5 sm:h-5 text-red-400" />
          <h3 className="text-white text-base sm:text-lg font-bold">{title}</h3>
        </div>
        <div
          className="relative overflow-hidden rounded-xl p-4 h-[380px] flex flex-col min-h-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.05), rgba(255,255,255,0.02)), linear-gradient(135deg, rgba(239, 68, 68, 0.05), rgba(220, 38, 38, 0.02))",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            boxShadow:
              "0 1px 2px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 4px 12px rgba(239, 68, 68, 0.08)",
          }}
        >
          <div className="text-red-400 text-center py-8">
            Error loading data: {error.message}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 mb-4">
        <TrendingDown className="w-4 h-4 sm:w-5 sm:h-5 text-red-400" />
        <h3 className="text-white text-base sm:text-lg font-bold">{title}</h3>
      </div>
      <div
        className="relative rounded-xl p-2 h-[380px] flex flex-col min-h-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0.05), rgba(255,255,255,0.02)), linear-gradient(135deg, rgba(239, 68, 68, 0.05), rgba(220, 38, 38, 0.02))",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          boxShadow:
            "0 1px 2px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 4px 12px rgba(239, 68, 68, 0.08)",
        }}
      >
        <ScrollArea className="flex-1 min-h-0">
          <table className="w-full">
            <thead className="border-b border-white/10">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    const isUserColumn = header.id === "username";
                    return (
                      <th
                        key={header.id}
                        className={`text-white/60 text-sm font-medium py-3 px-2 cursor-pointer hover:text-white/90 transition-colors whitespace-nowrap shrink-0 ${
                          isUserColumn
                            ? "text-left w-[30%] max-w-[140px]"
                            : "text-right"
                        }`}
                        onClick={header.column.getToggleSortingHandler()}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                      </th>
                    );
                  })}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors"
                >
                  {row.getVisibleCells().map((cell) => {
                    const isUserColumn = cell.column.id === "username";
                    return (
                      <td
                        key={cell.id}
                        className={`py-3 px-2 text-sm ${
                          isUserColumn ? "w-[30%] max-w-[140px]" : ""
                        }`}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>
    </div>
  );
};
