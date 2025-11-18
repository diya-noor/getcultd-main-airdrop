/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState, useMemo } from "react";
import {
  Award,
  Trophy,
  User,
  ArrowUp,
  ArrowDown,
  ChevronsUpDown,
  Check,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { TimeWindow } from "./types";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { useGetMindshareContributors } from "@/hooks/get-mindshare-contributors";
import { useGetMindshareProjects } from "@/hooks/get-mindshare-projects";
import { ContributorDetailsModal } from "@/components/modals/contributor-details-modal";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper,
  type SortingState,
} from "@tanstack/react-table";
import type { MindshareContributor } from "@/app/types";
import { Skeleton } from "@/components/ui/skeleton";

interface ContributorViewProps {
  timeWindow: TimeWindow;
}

const getRankBadge = (rank: number) => {
  if (rank === 1) return "🥇";
  if (rank === 2) return "🥈";
  if (rank === 3) return "🥉";
  return `#${rank}`;
};

const columnHelper = createColumnHelper<MindshareContributor>();

export const ContributorView: React.FC<ContributorViewProps> = ({
  timeWindow,
}) => {
  const [projectFilter, setProjectFilter] = useState<string>("all");
  const [comboboxOpen, setComboboxOpen] = useState(false);
  const [offset, setOffset] = useState(0);
  const [limit] = useState(20);
  const [selectedContributor, setSelectedContributor] = useState<{
    twitterUserId: string;
    twitterHandle: string;
  } | null>(null);
  const { data, isLoading } = useGetMindshareContributors({
    projectId: projectFilter === "all" ? undefined : projectFilter,
    offset,
    limit,
    timeWindow,
  });
  const { data: projectsData } = useGetMindshareProjects({
    timeWindow,
    limit: 100,
  });
  const [sorting, setSorting] = useState<SortingState>([]);

  const handleUserClick = (twitterUserId: string, handle: string) => {
    setSelectedContributor({ twitterUserId, twitterHandle: handle });
  };

  const handlePreviousPage = () => {
    setOffset(Math.max(0, offset - limit));
  };

  const handleNextPage = () => {
    setOffset(offset + limit);
  };

  const contributors = data?.contributors ?? [];
  const totalContributors = data?.total ? parseInt(data.total, 10) : 0;
  const hasMore = offset + limit < totalContributors;
  const currentPage = Math.floor(offset / limit) + 1;
  const totalPages = Math.ceil(totalContributors / limit);

  // Reset offset when project filter or timeWindow changes
  React.useEffect(() => {
    setOffset(0);
  }, [projectFilter, timeWindow]);

  const columns = useMemo(
    () => [
      columnHelper.accessor("rank", {
        header: "Rank",
        cell: (info) => (
          <div className="text-white/60 font-medium">
            {getRankBadge(info.getValue())}
          </div>
        ),
      }),
      columnHelper.accessor("twitterHandle", {
        header: "Name",
        cell: (info) => {
          const contributor = info.row.original;
          return (
            <div
              className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() =>
                handleUserClick(contributor.twitterUserId, info.getValue())
              }
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center overflow-hidden shrink-0">
                {contributor.profileImageUrl ? (
                  <img
                    src={contributor.profileImageUrl}
                    alt={info.getValue()}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const parent = e.currentTarget.parentElement;
                      if (parent) {
                        parent.innerHTML = `<div class="w-full h-full rounded-full border-2 border-white/20 flex items-center justify-center bg-white/5"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-white/60"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div>`;
                      }
                    }}
                  />
                ) : (
                  <div className="w-full h-full rounded-full border-2 border-white/20 flex items-center justify-center bg-white/5">
                    <User className="h-5 w-5 text-white/60" />
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <div className="text-white font-medium text-sm">
                  @{info.getValue()}
                </div>
              </div>
            </div>
          );
        },
      }),
      columnHelper.accessor("contributorRawScore", {
        header: "Contributor Score",
        cell: (info) => (
          <div className="text-white font-semibold text-right">
            {info.getValue().toFixed(4)}
          </div>
        ),
      }),
      columnHelper.accessor(
        projectFilter === "all"
          ? "globalMindsharePercentage"
          : "projectMindsharePercentage",
        {
          header:
            projectFilter === "all"
              ? "Global Mindshare (%)"
              : "Project Mindshare (%)",
          cell: (info) => {
            const value = info.getValue();
            return (
              <div className="text-purple-400 font-semibold text-right">
                {value != null ? value.toFixed(3) : "0.000"}%
              </div>
            );
          },
        }
      ),
      columnHelper.accessor("rewardPoints", {
        header: "Reward Points",
        cell: (info) => (
          <div className="text-white/80 text-sm text-right">
            {info.getValue().toFixed(2)}
          </div>
        ),
      }),
    ],
    [projectFilter]
  );

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: contributors,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 mb-4">
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" />
          <h3 className="text-white text-base sm:text-lg font-bold">
            Top Contributors by MSP
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-white/60 text-sm">Filter by Project:</span>
          <Popover open={comboboxOpen} onOpenChange={setComboboxOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                aria-expanded={comboboxOpen}
                className="w-[200px] justify-between bg-[rgba(255,255,255,0.03)] border-[#FFFFFF52] text-white hover:bg-[rgba(255,255,255,0.05)] focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20"
              >
                {projectFilter === "all"
                  ? "All Projects"
                  : projectsData?.projects.find(
                        (project) => project.projectId === projectFilter
                      )
                    ? `@${
                        projectsData.projects.find(
                          (project) => project.projectId === projectFilter
                        )?.projectHandle
                      }`
                    : "Select project..."}
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-0 bg-[#1a1a1a] border-[#FFFFFF52]">
              <Command>
                <CommandInput
                  placeholder="Search project..."
                  className="text-white"
                />
                <CommandList>
                  <CommandEmpty>No project found.</CommandEmpty>
                  <CommandGroup>
                    <CommandItem
                      value="all"
                      onSelect={(currentValue) => {
                        setProjectFilter(
                          currentValue === projectFilter ? "all" : currentValue
                        );
                        setComboboxOpen(false);
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          projectFilter === "all" ? "opacity-100" : "opacity-0"
                        )}
                      />
                      All Projects
                    </CommandItem>
                    {projectsData?.projects.map((project) => (
                      <CommandItem
                        key={project.projectId}
                        value={`${project.projectHandle} ${project.projectId}`}
                        onSelect={(currentValue) => {
                          const selectedProject = projectsData.projects.find(
                            (p) =>
                              `${p.projectHandle} ${p.projectId}` ===
                              currentValue
                          );
                          setProjectFilter(
                            selectedProject?.projectId === projectFilter
                              ? "all"
                              : selectedProject?.projectId || "all"
                          );
                          setComboboxOpen(false);
                        }}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            projectFilter === project.projectId
                              ? "opacity-100"
                              : "opacity-0"
                          )}
                        />
                        @{project.projectHandle}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <div className="bg-[rgba(255,255,255,0.03)] border border-[#FFFFFF52] rounded-lg overflow-hidden">
        {isLoading ? (
          <div className="space-y-3 p-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <Skeleton key={i} className="h-16 bg-white/5" />
            ))}
          </div>
        ) : (
          <div className="overflow-y-auto">
            <table className="w-full">
              <thead className="border-b border-white/10">
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      const isRightAligned = [
                        "contributorRawScore",
                        "globalMindsharePercentage",
                        "projectMindsharePercentage",
                        "rewardPoints",
                      ].includes(header.column.id);
                      return (
                        <th
                          key={header.id}
                          className={`text-white/60 text-sm font-medium py-3 px-4 cursor-pointer hover:text-white/90 transition-colors ${isRightAligned ? "text-right" : "text-left"}`}
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          <div
                            className={`flex items-center gap-1.5 ${isRightAligned ? "justify-end" : ""}`}
                          >
                            {flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                            {header.column.getIsSorted() === "asc" ? (
                              <ArrowUp className="w-3.5 h-3.5" />
                            ) : header.column.getIsSorted() === "desc" ? (
                              <ArrowDown className="w-3.5 h-3.5" />
                            ) : (
                              <ChevronsUpDown className="w-3.5 h-3.5 opacity-40" />
                            )}
                          </div>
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
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="py-3 px-4 text-sm">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalContributors > limit && (
        <div className="mt-4 flex items-center justify-between pt-4 border-t border-white/10">
          <div className="text-sm text-white/60">
            Showing {offset + 1}-{Math.min(offset + limit, totalContributors)}{" "}
            of {totalContributors}
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePreviousPage}
              disabled={offset === 0 || isLoading}
              className="flex items-center gap-2 bg-[rgba(255,255,255,0.03)] border-[#FFFFFF52] text-white hover:bg-[rgba(255,255,255,0.05)] disabled:opacity-50"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            <span className="text-sm text-white/60">
              Page {currentPage} of {totalPages}
            </span>

            <Button
              variant="outline"
              size="sm"
              onClick={handleNextPage}
              disabled={!hasMore || isLoading}
              className="flex items-center gap-2 bg-[rgba(255,255,255,0.03)] border-[#FFFFFF52] text-white hover:bg-[rgba(255,255,255,0.05)] disabled:opacity-50"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      <div className="mt-4 text-center text-sm text-white/60">
        <Award className="w-4 h-4 inline mr-1" />
        Daily pool: 30,000 MSP distributed proportionally
      </div>

      {selectedContributor && (
        <ContributorDetailsModal
          isOpen={!!selectedContributor}
          onClose={() => setSelectedContributor(null)}
          twitterUserId={selectedContributor.twitterUserId}
          twitterHandle={selectedContributor.twitterHandle}
        />
      )}
    </div>
  );
};
