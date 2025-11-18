import React from "react";
import { SortField, SortOrder } from "./table-types";
import { HeatmapSortOption } from "./heatmap-selector";

interface TableHeaderProps {
  sortField: SortField;
  sortOrder: SortOrder;
  onSort: (field: SortField) => void;
  heatmapOption?: HeatmapSortOption;
}

export const TableHeader: React.FC<TableHeaderProps> = ({
  sortField,
  sortOrder,
  onSort,
  heatmapOption = "score",
}) => {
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

  const getSortField = (option: HeatmapSortOption): SortField => {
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

  const mainSortField = getSortField(heatmapOption);

  return (
    <div className="flex items-center pb-2 mb-3 border-b border-white/10 gap-2">
      {/* Fixed User Header */}
      <div className="text-[#7F7F7F] text-xs font-medium shrink-0 w-36">
        User
      </div>

      {/* Scrollable Data Headers */}
      <div className="flex-1 min-w-0 grid grid-cols-3 gap-4">
        <button
          onClick={() => onSort(mainSortField)}
          className="text-[#7F7F7F] text-xs font-medium hover:text-white transition-colors flex items-center justify-center whitespace-nowrap"
        >
          {getColumnTitle(heatmapOption)}
        </button>
        <button
          onClick={() => onSort("weeklyDelta")}
          className="text-[#7F7F7F] text-xs font-medium hover:text-white transition-colors flex items-center justify-center whitespace-nowrap"
        >
          Weekly Δ
        </button>
        <button
          onClick={() => onSort("monthlyDelta")}
          className="text-[#7F7F7F] text-xs font-medium hover:text-white transition-colors flex items-center justify-center whitespace-nowrap"
        >
          Monthly Δ
        </button>
      </div>
    </div>
  );
};
