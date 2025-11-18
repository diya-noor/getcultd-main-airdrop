"use client";

import React, { useState } from "react";
import { MindshareStats } from "./mindshare-stats";
import { ProjectTreemap } from "./project-treemap";
import { ContributorView } from "./contributor-view";
import { MindshareGainerTable } from "./mindshare-gainer-table";
import { MindshareLoserTable } from "./mindshare-loser-table";
import { TimeWindow } from "./types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function MindshareOverview() {
  const [timeWindow, setTimeWindow] = useState<TimeWindow>("7d");

  return (
    <div className="w-full">
      <MindshareStats timeWindow={timeWindow} />

      <div className="mb-6 flex items-center justify-end gap-2">
        <span className="text-white/60 text-sm">Time Window:</span>
        <Select
          value={timeWindow}
          onValueChange={(value) => setTimeWindow(value as TimeWindow)}
        >
          <SelectTrigger className="bg-[rgba(255,255,255,0.03)] border-[#FFFFFF52] text-white hover:bg-[rgba(255,255,255,0.05)] focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-[#1a1a1a] border-[#FFFFFF52] text-white">
            <SelectItem value="1d">1 Day</SelectItem>
            <SelectItem value="7d">7 Days</SelectItem>
            <SelectItem value="30d">30 Days</SelectItem>
            <SelectItem value="4m">4 Months</SelectItem>
            <SelectItem value="1y">1 Year</SelectItem>
            <SelectItem value="all">All Time</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full items-start mb-8">
        {/* Left Column - Stacked Gainer/Loser Tables */}
        <div className="lg:col-span-1 space-y-4">
          <MindshareGainerTable
            title="Momentum Leaders"
            timeWindow={timeWindow}
          />
          <MindshareLoserTable
            title="Momentum Losers"
            timeWindow={timeWindow}
          />
        </div>

        {/* Right Column - Project Treemap */}
        <div className="lg:col-span-2">
          <ProjectTreemap timeWindow={timeWindow} />
        </div>
      </div>

      {/* Contributor View */}
      <div className="mt-8">
        <ContributorView timeWindow={timeWindow} />
      </div>
    </div>
  );
}
