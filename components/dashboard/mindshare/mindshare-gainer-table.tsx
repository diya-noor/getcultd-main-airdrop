/* eslint-disable @next/next/no-img-element */
import React, { useMemo, useState } from "react";
import { TrendingUp, ArrowUp, ArrowDown, User } from "lucide-react";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { TimeWindow } from "./types";
import { useGetMindshareProjects } from "@/hooks/get-mindshare-projects";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper,
  type SortingState,
} from "@tanstack/react-table";
import type { MindshareProject } from "@/app/types";
import { ProjectDetailsModal } from "@/components/modals/project-details-modal";
import { Skeleton } from "@/components/ui/skeleton";

interface MindshareGainerTableProps {
  title: string;
  timeWindow: TimeWindow;
}

const columnHelper = createColumnHelper<MindshareProject>();

export const MindshareGainerTable: React.FC<MindshareGainerTableProps> = ({
  title,
  timeWindow,
}) => {
  const { data, isLoading, error } = useGetMindshareProjects({
    timeWindow,
  });
  const [sorting, setSorting] = React.useState<SortingState>([
    { id: "momentumPercentage", desc: true },
  ]);
  const [selectedProject, setSelectedProject] = useState<{
    projectId: string;
    projectHandle: string;
    profileImageUrl: string | null;
  } | null>(null);

  const columns = useMemo(
    () => [
      columnHelper.accessor("projectHandle", {
        header: "Project",
        size: 150,
        cell: (info) => {
          const project = info.row.original;
          return (
            <div
              className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
              title={info.getValue()}
              onClick={() =>
                setSelectedProject({
                  projectId: project.projectId,
                  projectHandle: info.getValue(),
                  profileImageUrl: project.profileImageUrl,
                })
              }
            >
              <div className="w-8 h-8 rounded-full flex items-center justify-center overflow-hidden shrink-0">
                {project.profileImageUrl ? (
                  <img
                    src={project.profileImageUrl}
                    alt={info.getValue()}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const parent = e.currentTarget.parentElement;
                      if (parent) {
                        parent.innerHTML = `<div class="w-full h-full rounded-full border-2 border-white/20 flex items-center justify-center bg-white/5"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-white/60"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div>`;
                      }
                    }}
                  />
                ) : (
                  <div className="w-full h-full rounded-full border-2 border-white/20 flex items-center justify-center bg-white/5">
                    <User className="h-4 w-4 text-white/60" />
                  </div>
                )}
              </div>
              <div className="text-white font-medium truncate max-w-[100px]">
                @{info.getValue()}
              </div>
            </div>
          );
        },
      }),
      columnHelper.accessor("mindsharePercentage", {
        header: "Mindshare",
        size: 90,
        cell: (info) => (
          <div className="text-purple-400 font-semibold text-right">
            {info.getValue().toFixed(2)}%
          </div>
        ),
      }),
      columnHelper.accessor("momentumPercentage", {
        header: "Momentum",
        size: 100,
        cell: (info) => {
          const value = info.getValue();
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
              {value.toFixed(1)}%
            </div>
          );
        },
      }),
      columnHelper.accessor("tweetsCount", {
        header: "Tweets",
        size: 70,
        cell: (info) => (
          <div className="text-white/80 text-right">{info.getValue()}</div>
        ),
      }),
    ],
    [],
  );

  // Get all projects (table will handle sorting)
  const gainers = useMemo(() => {
    return data?.projects || [];
  }, [data]);

  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: gainers,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  if (isLoading) {
    return (
      <div className="w-full">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
          <h3 className="text-white text-base sm:text-lg font-bold">{title}</h3>
        </div>
        <div
          className="relative overflow-hidden rounded-xl p-4 h-[384px] flex flex-col min-h-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.05), rgba(255,255,255,0.02)), linear-gradient(135deg, rgba(34, 197, 94, 0.05), rgba(22, 163, 74, 0.02))",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            boxShadow:
              "0 1px 2px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 4px 12px rgba(34, 197, 94, 0.08)",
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
          <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
          <h3 className="text-white text-base sm:text-lg font-bold">{title}</h3>
        </div>
        <div
          className="relative overflow-hidden rounded-xl p-4 h-[384px] flex flex-col min-h-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.05), rgba(255,255,255,0.02)), linear-gradient(135deg, rgba(34, 197, 94, 0.05), rgba(22, 163, 74, 0.02))",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            boxShadow:
              "0 1px 2px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 4px 12px rgba(34, 197, 94, 0.08)",
          }}
        >
          <div className="text-red-400 text-center py-8">
            Error loading data
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
        <h3 className="text-white text-base sm:text-lg font-bold">{title}</h3>
      </div>
      <div
        className="relative rounded-xl p-2 h-[384px] flex flex-col min-h-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255,255,255,0.05), rgba(255,255,255,0.02)), linear-gradient(135deg, rgba(34, 197, 94, 0.05), rgba(22, 163, 74, 0.02))",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          boxShadow:
            "0 1px 2px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.05), 0 4px 12px rgba(34, 197, 94, 0.08)",
        }}
      >
        <ScrollArea className="flex-1 min-h-0">
          <table className="w-full">
            <thead className="border-b border-white/10">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    const isProjectColumn = header.id === "projectHandle";
                    return (
                      <th
                        key={header.id}
                        className={`text-white/60 text-sm font-medium py-3 px-2 cursor-pointer hover:text-white/90 transition-colors whitespace-nowrap shrink-0 ${
                          isProjectColumn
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
                    const isProjectColumn = cell.column.id === "projectHandle";
                    return (
                      <td
                        key={cell.id}
                        className={`py-3 px-2 text-sm ${
                          isProjectColumn ? "w-[30%] max-w-[140px]" : ""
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

      {selectedProject && (
        <ProjectDetailsModal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          projectId={selectedProject.projectId}
          projectHandle={selectedProject.projectHandle}
          profileImageUrl={selectedProject.profileImageUrl}
        />
      )}
    </div>
  );
};
