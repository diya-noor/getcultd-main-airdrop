/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState } from "react";
import { TrendingUp, TrendingDown, User } from "lucide-react";
import { Project } from "./types";

interface TreemapNodeData {
  name: string;
  value?: number;
  project?: Project;
  rank?: number;
  screenWidth?: number;
  children?: TreemapNodeData[];
}

interface ProjectTreemapNodeProps {
  node: {
    id: string;
    path: string;
    x: number;
    y: number;
    width: number;
    height: number;
    data: TreemapNodeData;
    color: string;
    borderColor: string;
  };
  animatedProps: any;
  borderWidth: number;
}

const ProjectTreemapNodeComponent: React.FC<ProjectTreemapNodeProps> = ({
  node,
  animatedProps,
  borderWidth,
}) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });

  if (!node.data || !node.data.project || !node.data.rank) {
    return null;
  }

  const { project, rank, screenWidth = 1024 } = node.data;
  const width = node.width;
  const height = node.height;

  const isUltraCompact = width < 70 || height < 55;
  const minDimension = Math.min(width, height);

  const momentumIsPositive = (project.momentumPct ?? 0) >= 0;

  const handleMouseEnter = (e: React.MouseEvent) => {
    setShowTooltip(true);
    updateTooltipPosition(e);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    updateTooltipPosition(e);
  };

  const handleMouseLeave = () => {
    setShowTooltip(false);
  };

  const updateTooltipPosition = (e: React.MouseEvent) => {
    const tooltipWidth = 280;
    const tooltipHeight = 400;
    const offset = 15;
    const padding = 10;

    let x = e.clientX + offset;
    let y = e.clientY + offset;

    // Check if tooltip would overflow right edge
    if (x + tooltipWidth + padding > window.innerWidth) {
      x = e.clientX - tooltipWidth - offset;
    }

    // Check if tooltip would overflow bottom edge
    if (y + tooltipHeight + padding > window.innerHeight) {
      y = window.innerHeight - tooltipHeight - padding;
    }

    // Check if tooltip would overflow left edge
    if (x < padding) {
      x = padding;
    }

    // Check if tooltip would overflow top edge
    if (y < padding) {
      y = padding;
    }

    setTooltipPosition({ x, y });
  };

  const handleTileClick = () => {
    // Check if onProjectClick callback is available in the node data
    const onProjectClick = (node.data as any).onProjectClick;
    if (onProjectClick && project.projectId) {
      onProjectClick(
        project.projectId,
        project.projectHandle,
        project.profileImageUrl,
      );
    } else if (project.projectHandle) {
      window.open(
        `https://x.com/${project.projectHandle}`,
        "_blank",
        "noopener,noreferrer",
      );
    }
  };

  const getBackgroundStyle = () => {
    const hash = project.projectHandle
      .split("")
      .reduce((acc, char) => acc + char.charCodeAt(0), 0);

    const colorVariants = [
      {
        bg: "linear-gradient(135deg, rgba(151, 71, 255, 0.08) 0%, rgba(99, 102, 241, 0.05) 100%)",
        accent: "rgba(151, 71, 255, 0.3)",
        glow: "rgba(151, 71, 255, 0.15)",
      },
      {
        bg: "linear-gradient(135deg, rgba(59, 130, 246, 0.08) 0%, rgba(37, 99, 235, 0.05) 100%)",
        accent: "rgba(59, 130, 246, 0.3)",
        glow: "rgba(59, 130, 246, 0.15)",
      },
      {
        bg: "linear-gradient(135deg, rgba(34, 197, 94, 0.08) 0%, rgba(22, 163, 74, 0.05) 100%)",
        accent: "rgba(34, 197, 94, 0.3)",
        glow: "rgba(34, 197, 94, 0.15)",
      },
      {
        bg: "linear-gradient(135deg, rgba(251, 146, 60, 0.08) 0%, rgba(249, 115, 22, 0.05) 100%)",
        accent: "rgba(251, 146, 60, 0.3)",
        glow: "rgba(251, 146, 60, 0.15)",
      },
      {
        bg: "linear-gradient(135deg, rgba(236, 72, 153, 0.08) 0%, rgba(219, 39, 119, 0.05) 100%)",
        accent: "rgba(236, 72, 153, 0.3)",
        glow: "rgba(236, 72, 153, 0.15)",
      },
      {
        bg: "linear-gradient(135deg, rgba(20, 184, 166, 0.08) 0%, rgba(13, 148, 136, 0.05) 100%)",
        accent: "rgba(20, 184, 166, 0.3)",
        glow: "rgba(20, 184, 166, 0.15)",
      },
    ];

    return colorVariants[hash % colorVariants.length];
  };

  const bgStyle = getBackgroundStyle();

  return (
    <>
      <div
        className={`absolute overflow-hidden ${project.projectHandle ? "cursor-pointer" : "cursor-default"}`}
        style={{
          left: `${node.x}px`,
          top: `${node.y}px`,
          width: `${node.width}px`,
          height: `${node.height}px`,
          padding: `clamp(2px, ${minDimension * 0.06}px, 12px)`,
          background: `linear-gradient(to bottom, rgba(255,255,255,0.05), rgba(255,255,255,0.02)), ${bgStyle.bg}`,
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          borderRadius: `clamp(2px, ${minDimension * 0.04}px, 8px)`,
          boxShadow: `
              0 1px 2px rgba(0, 0, 0, 0.3),
              inset 0 1px 0 rgba(255, 255, 255, 0.05),
              0 0 0 1px rgba(0, 0, 0, 0.1),
              0 4px 12px ${bgStyle.glow}
            `,
        }}
        onClick={handleTileClick}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="relative z-10 flex flex-col h-full overflow-hidden">
          <div
            className={`${isUltraCompact ? "mb-0.5" : "mb-1"} shrink-0 min-h-0`}
          >
            <div
              className="flex items-center gap-1.5 text-white font-bold leading-tight"
              style={{
                fontSize: `clamp(8px, ${minDimension * 0.14}px, 20px)`,
              }}
            >
              <span className="shrink-0">#{rank}</span>
              {!isUltraCompact && minDimension >= 60 && (
                <div
                  className="shrink-0 rounded-full flex items-center justify-center overflow-hidden"
                  style={{
                    width: `clamp(12px, ${minDimension * 0.12}px, 24px)`,
                    height: `clamp(12px, ${minDimension * 0.12}px, 24px)`,
                    minWidth: `clamp(12px, ${minDimension * 0.12}px, 24px)`,
                  }}
                >
                  {project.profileImageUrl ? (
                    <img
                      src={project.profileImageUrl}
                      alt={project.projectName}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const parent = e.currentTarget.parentElement;
                        if (parent) {
                          parent.innerHTML = `<div class="w-full h-full rounded-full border border-white/20 flex items-center justify-center bg-white/5"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-white/60" style="padding: 20%"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div>`;
                        }
                      }}
                    />
                  ) : (
                    <div className="w-full h-full rounded-full border border-white/20 flex items-center justify-center bg-white/5">
                      <User
                        className="text-white/60"
                        style={{
                          width: "60%",
                          height: "60%",
                        }}
                      />
                    </div>
                  )}
                </div>
              )}
              <span
                className="font-semibold text-white/80 truncate"
                style={{
                  fontSize: `clamp(7px, ${minDimension * 0.11}px, 14px)`,
                }}
              >
                {project.projectName}
              </span>
            </div>
            <div
              className="text-[#7F7F7F] leading-tight"
              style={{
                fontSize: `clamp(6px, ${minDimension * 0.09}px, 11px)`,
              }}
            >
              @{project.projectHandle}
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-center min-h-0 gap-0.5">
            <div
              className="text-purple-400 font-bold leading-tight"
              style={{
                fontSize: `clamp(10px, ${minDimension * 0.24}px, 44px)`,
                textShadow:
                  "0 2px 4px rgba(0, 0, 0, 0.3), 0 1px 2px rgba(0, 0, 0, 0.2)",
              }}
            >
              {project.mindsharePct.toFixed(isUltraCompact ? 1 : 2)}%
            </div>

            {!isUltraCompact && minDimension >= 80 && (
              <div
                className="text-white/70 leading-tight"
                style={{
                  fontSize: `clamp(7px, ${minDimension * 0.08}px, 10px)`,
                }}
              >
                👥 {project.uniqueAuthors} · 📝 {project.tweetsCount}
              </div>
            )}
          </div>
        </div>
      </div>

      {showTooltip && (
        <div
          className="fixed z-9999 pointer-events-none"
          style={{
            left: `${tooltipPosition.x}px`,
            top: `${tooltipPosition.y}px`,
          }}
        >
          <div className="bg-[#1a1a1a] border border-white/20 rounded-lg shadow-2xl p-4 min-w-[280px]">
            <div className="flex items-center gap-3 mb-3 pb-3 border-b border-white/10">
              <span className="text-2xl font-bold text-white">#{rank}</span>
              <div className="w-10 h-10 rounded-full flex items-center justify-center overflow-hidden shrink-0">
                {project.profileImageUrl ? (
                  <img
                    src={project.profileImageUrl}
                    alt={project.projectName}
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
              <div>
                <div className="text-white font-semibold">
                  {project.projectName}
                </div>
                <div className="text-white/60 text-sm">
                  @{project.projectHandle}
                </div>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-white/60">Mindshare:</span>
                <span className="text-purple-400 font-bold">
                  {project.mindsharePct.toFixed(2)}%
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-white/60">📊 Total Engagement:</span>
                <span className="text-white font-semibold">
                  {project.totalEngagement.toLocaleString(undefined, {
                    maximumFractionDigits: 1,
                  })}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-white/60">👥 Unique Authors:</span>
                <span className="text-white font-semibold">
                  {project.uniqueAuthors}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-white/60">📝 Tweets:</span>
                <span className="text-white font-semibold">
                  {project.tweetsCount}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-white/60">📈 Avg Engagement/Author:</span>
                <span className="text-white font-semibold">
                  {project.avgEngagementPerAuthor.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-white/60">👁️ Avg Engagement/View:</span>
                <span className="text-white font-semibold">
                  {project.avgEngagementPerView.toFixed(3)}
                </span>
              </div>

              {project.momentumPct !== null && (
                <div className="flex justify-between items-center pt-2 border-t border-white/10">
                  <span className="text-white/60">🔥 Momentum:</span>
                  <span
                    className={`font-bold flex items-center gap-1 ${
                      momentumIsPositive ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {momentumIsPositive ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {momentumIsPositive ? "+" : ""}
                    {project.momentumPct.toFixed(1)}%
                  </span>
                </div>
              )}
            </div>

            <div className="mt-3 pt-3 border-t border-white/10 text-xs text-white/40 text-center">
              Click to view on X
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const ProjectTreemapNode = React.memo(
  ProjectTreemapNodeComponent,
  (prevProps, nextProps) => {
    return (
      prevProps.node.id === nextProps.node.id &&
      prevProps.node.width === nextProps.node.width &&
      prevProps.node.height === nextProps.node.height &&
      prevProps.node.x === nextProps.node.x &&
      prevProps.node.y === nextProps.node.y
    );
  },
);

ProjectTreemapNode.displayName = "ProjectTreemapNode";
