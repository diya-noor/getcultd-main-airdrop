import React from "react";
import { TimeWindow } from "./types";

interface MindshareProjectHeaderProps {
  timeWindow: TimeWindow;
}

export const MindshareProjectHeader: React.FC<MindshareProjectHeaderProps> = ({
  timeWindow,
}) => {
  const getWindowTitle = (window: TimeWindow) => {
    switch (window) {
      case "1d":
        return "Daily";
      case "7d":
        return "Weekly";
      case "30d":
        return "Monthly";
      case "4m":
        return "Quarterly";
      case "1y":
        return "Yearly";
      case "all":
        return "All-Time";
      default:
        return "Weekly";
    }
  };

  return (
    <div className="flex items-center pb-2 border-b border-white/10 gap-2">
      {/* Fixed Project Header */}
      <div className="text-[#7F7F7F] text-xs font-medium shrink-0 w-36">
        Project
      </div>

      {/* Scrollable Data Headers */}
      <div className="flex-1 min-w-0 grid grid-cols-3 gap-4">
        <div className="text-[#7F7F7F] text-xs font-medium text-center whitespace-nowrap">
          Mindshare %
        </div>
        <div className="text-[#7F7F7F] text-xs font-medium text-center whitespace-nowrap">
          {getWindowTitle(timeWindow)} Δ
        </div>
        <div className="text-[#7F7F7F] text-xs font-medium text-center whitespace-nowrap">
          Engagement
        </div>
      </div>
    </div>
  );
};
