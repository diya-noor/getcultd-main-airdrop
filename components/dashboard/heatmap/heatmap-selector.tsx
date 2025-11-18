"use client";

import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type HeatmapSortOption = "score" | "points" | "actions";

export interface HeatmapSelectorProps {
  selectedOption: HeatmapSortOption;
  onChange: (option: HeatmapSortOption) => void;
}

const options: { value: HeatmapSortOption; label: string }[] = [
  { value: "score", label: "Top 20 Grinders by Level" },
  { value: "points", label: "Top 20 Grinders by Score" },
  { value: "actions", label: "Top 20 Grinders by Action" },
];

export const HeatmapSelector: React.FC<HeatmapSelectorProps> = ({
  selectedOption,
  onChange,
}) => {
  return (
    <Select value={selectedOption} onValueChange={onChange}>
      <SelectTrigger className="bg-[rgba(255,255,255,0.03)] max-w-fit border-[#FFFFFF52] text-white hover:bg-[rgba(255,255,255,0.05)] focus:border-purple-400 focus:ring-purple-400/20 min-w-[240px]">
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="bg-black/95 backdrop-blur-sm border-[#FFFFFF52]">
        {options.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
            className="text-white focus:bg-[rgba(255,255,255,0.1)] focus:text-white"
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
