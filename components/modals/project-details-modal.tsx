"use client";

import React, { useState } from "react";
import {
  TrendingUp,
  Users,
  FileText,
  Activity,
  ExternalLink,
  User,
} from "lucide-react";
import { useGetMindshareProjectDetails } from "@/hooks/get-mindshare-project-details";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";

interface ProjectDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectId: string;
  projectHandle: string;
  profileImageUrl: string | null;
}

const timeWindowLabels: Record<string, string> = {
  "1d": "Last 24 Hours",
  "7d": "Last 7 Days",
  "30d": "Last 30 Days",
  "4m": "Last 4 Months",
  "1y": "Last Year",
  all: "All Time",
};

export const ProjectDetailsModal: React.FC<ProjectDetailsModalProps> = ({
  isOpen,
  onClose,
  projectId,
  projectHandle,
  profileImageUrl,
}) => {
  const [selectedWindow, setSelectedWindow] = useState<string>("7d");
  const { data, isLoading } = useGetMindshareProjectDetails(projectId, [
    "1d",
    "7d",
    "30d",
    "4m",
    "1y",
    "all",
  ]);

  const selectedData = data?.windows?.find(
    (w) => w.timeWindow === selectedWindow
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] pt-6 sm:pt-12 px-4 sm:px-6 space-y-4 gap-0 overflow-y-auto">
        <DialogHeader className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center overflow-hidden shrink-0">
                {profileImageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profileImageUrl}
                    alt={projectHandle}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const parent = e.currentTarget.parentElement;
                      if (parent) {
                        parent.innerHTML = `<div class="w-full h-full rounded-full border-2 border-white/20 flex items-center justify-center bg-white/5"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-white/60"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div>`;
                      }
                    }}
                  />
                ) : (
                  <div className="w-full h-full rounded-full border-2 border-white/20 flex items-center justify-center bg-white/5">
                    <User className="h-5 w-5 sm:h-6 sm:w-6 text-white/60" />
                  </div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <DialogTitle className="text-xl sm:text-2xl font-bold text-white truncate">
                  @{projectHandle}
                </DialogTitle>
                <DialogDescription className="text-white/60 text-xs sm:text-sm">
                  Project Mindshare Details
                </DialogDescription>
              </div>
            </div>
            <button
              onClick={() =>
                window.open(
                  `https://x.com/${projectHandle}`,
                  "_blank",
                  "noopener,noreferrer"
                )
              }
              className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-medium transition-colors shrink-0 w-full sm:w-auto"
            >
              View on X
              <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
            </button>
          </div>
        </DialogHeader>

        {/* Time Window Selector */}
        <div className="mb-4 sm:mb-6 flex gap-1.5 sm:gap-2 flex-wrap">
          {["1d", "7d", "30d", "4m", "1y", "all"].map((window) => (
            <button
              key={window}
              onClick={() => setSelectedWindow(window)}
              className={`px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                selectedWindow === window
                  ? "bg-purple-600 text-white"
                  : "bg-white/5 text-white/60 hover:bg-white/10"
              }`}
            >
              <span className="hidden sm:inline">
                {timeWindowLabels[window]}
              </span>
              <span className="sm:hidden">{window}</span>
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="space-y-3 sm:space-y-4">
            {[...Array(4)].map((_, i) => (
              <Skeleton
                key={i}
                className="h-20 sm:h-24 bg-white/5 rounded-lg"
              />
            ))}
          </div>
        ) : selectedData ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {/* Mindshare */}
            <div
              className="p-3 sm:p-4 rounded-xl border border-white/10"
              style={{
                background: "rgba(255,255,255,0.03)",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-400 shrink-0" />
                <h3 className="text-white/60 text-xs sm:text-sm">Mindshare</h3>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-purple-400 wrap-break-word">
                {selectedData.mindsharePercentage.toFixed(2)}%
              </div>
            </div>

            {/* Total Engagement */}
            <div
              className="p-3 sm:p-4 rounded-xl border border-white/10"
              style={{
                background: "rgba(255,255,255,0.03)",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-400 shrink-0" />
                <h3 className="text-white/60 text-xs sm:text-sm">
                  Total Engagement
                </h3>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-white wrap-break-word">
                {selectedData.totalEngagement.toFixed(2)}
              </div>
            </div>

            {/* Unique Authors */}
            <div
              className="p-3 sm:p-4 rounded-xl border border-white/10"
              style={{
                background: "rgba(255,255,255,0.03)",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-400 shrink-0" />
                <h3 className="text-white/60 text-xs sm:text-sm">
                  Unique Authors
                </h3>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-white wrap-break-word">
                {selectedData.uniqueAuthors}
              </div>
            </div>

            {/* Tweets Count */}
            <div
              className="p-3 sm:p-4 rounded-xl border border-white/10"
              style={{
                background: "rgba(255,255,255,0.03)",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-400 shrink-0" />
                <h3 className="text-white/60 text-xs sm:text-sm">Tweets</h3>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-white wrap-break-word">
                {selectedData.tweetsCount}
              </div>
            </div>

            {/* Avg Engagement per Author */}
            <div
              className="p-3 sm:p-4 rounded-xl border border-white/10"
              style={{
                background: "rgba(255,255,255,0.03)",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400 shrink-0" />
                <h3 className="text-white/60 text-xs sm:text-sm">
                  Avg Engagement/Author
                </h3>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-white wrap-break-word">
                {selectedData.averageEngagementPerAuthor.toFixed(2)}
              </div>
            </div>

            {/* Avg Engagement per View */}
            <div
              className="p-3 sm:p-4 rounded-xl border border-white/10"
              style={{
                background: "rgba(255,255,255,0.03)",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-400 shrink-0" />
                <h3 className="text-white/60 text-xs sm:text-sm">
                  Avg Engagement/View
                </h3>
              </div>
              <div className="text-xl sm:text-2xl font-bold text-white wrap-break-word">
                {selectedData.averageEngagementPerView.toFixed(4)}
              </div>
            </div>

            {/* Momentum */}
            <div
              className="p-3 sm:p-4 rounded-xl border border-white/10 col-span-2"
              style={{
                background: "rgba(255,255,255,0.03)",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-400 shrink-0" />
                <h3 className="text-white/60 text-xs sm:text-sm">Momentum</h3>
              </div>
              <div
                className={`text-xl sm:text-2xl font-bold wrap-break-word ${
                  selectedData.momentumPercentage >= 0
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {selectedData.momentumPercentage >= 0 ? "+" : ""}
                {selectedData.momentumPercentage.toFixed(1)}%
              </div>
            </div>
          </div>
        ) : (
          <Empty className="border-0">
            <EmptyHeader>
              <EmptyTitle>No data available</EmptyTitle>
              <EmptyDescription>
                No data available for selected time window
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </DialogContent>
    </Dialog>
  );
};
