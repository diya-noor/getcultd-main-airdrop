import React from "react";
import { Project } from "./types";

interface MindshareProjectRowProps {
  project: Project;
  onProjectClick: (handle: string) => void;
}

export const MindshareProjectRow: React.FC<MindshareProjectRowProps> = ({
  project,
  onProjectClick,
}) => {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toFixed(0);
  };

  return (
    <div className="flex items-center p-2 rounded-lg hover:bg-white/5 transition-colors gap-2">
      {/* Fixed Project Column */}
      <div
        className="flex items-center gap-2 shrink-0 w-36 cursor-pointer"
        onClick={() => onProjectClick(project.projectHandle)}
        title="Click to view project on X"
      >
        <div className="relative w-6 h-6 shrink-0 rounded-full bg-purple-600 flex items-center justify-center">
          <span className="text-white font-bold text-xs">
            {project.projectName.charAt(0).toUpperCase()}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-white font-medium text-xs whitespace-nowrap overflow-hidden text-ellipsis">
            {project.projectName}
          </div>
        </div>
      </div>

      {/* Scrollable Data Columns */}
      <div className="flex-1 min-w-0 grid grid-cols-3 gap-4">
        {/* Mindshare % Column */}
        <div className="text-white text-xs text-center whitespace-nowrap font-medium">
          {project.mindsharePct.toFixed(2)}%
        </div>

        {/* Momentum Delta Column */}
        <div className="text-center whitespace-nowrap">
          {project.momentumPct !== null && project.momentumPct !== undefined ? (
            <span
              className={`text-xs font-medium ${project.momentumPct >= 0 ? "text-green-400" : "text-red-400"}`}
            >
              {project.momentumPct > 0 ? "+" : ""}
              {project.momentumPct.toFixed(1)}%
            </span>
          ) : (
            <span className="text-[#7F7F7F] text-xs">N/A</span>
          )}
        </div>

        {/* Engagement Column */}
        <div className="text-center whitespace-nowrap">
          <span className="text-white/70 text-xs">
            {formatNumber(project.totalEngagement)}
          </span>
        </div>
      </div>
    </div>
  );
};
