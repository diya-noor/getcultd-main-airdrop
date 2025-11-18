"use client";

import React, { useMemo, useState, useEffect, useCallback } from "react";
import { Grid3X3 } from "lucide-react";
import { ResponsiveTreeMapHtml } from "@nivo/treemap";
import { User } from "./types";
import { HeatmapSelector, HeatmapSortOption } from "./heatmap-selector";
import { CustomTreemapNode } from "./custom-treemap-node";

interface TreemapVisualizationProps {
  users: User[];
  selectedOption?: HeatmapSortOption;
  onOptionChange?: (option: HeatmapSortOption) => void;
}

function transformValues(
  values: number[],
  method = "linear",
  totalArea = 10000,
) {
  // All input values are guaranteed to be > 0 from filtering
  let transformed;

  switch (method) {
    case "log":
      transformed = values.map((v) => Math.log1p(v)); // log(1+v)
      break;
    case "sqrt":
      transformed = values.map((v) => Math.sqrt(v));
      break;
    default: // linear
      transformed = [...values];
  }

  const sum = transformed.reduce((a, b) => a + b, 0);
  return transformed.map((v) => (v / sum) * totalArea);
}

export const TreemapVisualization: React.FC<TreemapVisualizationProps> = ({
  users,
  selectedOption = "score",
  onOptionChange,
}) => {
  const [containerWidth, setContainerWidth] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1024,
  );

  // Calculate optimal height based on screen size and user count
  const calculateOptimalHeight = useCallback(
    (userCount: number, width: number) => {
      if (userCount === 0) return 400;

      // Mobile responsive heights
      if (width < 640) {
        // mobile
        if (userCount <= 6) return 500;
        if (userCount <= 15) return 600;
        return 700;
      } else if (width < 1024) {
        // tablet
        if (userCount <= 6) return 600;
        if (userCount <= 15) return 700;
        return 800;
      } else {
        // desktop
        const targetDesktopHeight = 815;
        if (userCount <= 6) return targetDesktopHeight;
        if (userCount <= 25) return targetDesktopHeight;
        return Math.min(900, Math.max(targetDesktopHeight, 900));
      }
    },
    [],
  );

  const containerHeight = useMemo(
    () => calculateOptimalHeight(users.length, containerWidth),
    [users.length, containerWidth, calculateOptimalHeight],
  );

  // Track container width for responsive behavior with debouncing
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const updateWidth = () => {
      // Debounce resize events for better performance
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setContainerWidth(window.innerWidth);
      }, 150);
    };

    window.addEventListener("resize", updateWidth);
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", updateWidth);
    };
  }, []);

  // Transform users data to nivo treemap format
  const treemapData = useMemo(() => {
    if (users.length === 0) {
      return {
        name: "root",
        children: [],
      };
    }

    // Filter out users with zero values for the selected option
    const usersWithValues = users.filter((user) => {
      switch (selectedOption) {
        case "score":
          return user.score > 0;
        case "points":
          return user.earnedPoints > 0;
        case "actions":
          return user.totalActions > 0;
        default:
          return user.score > 0;
      }
    });

    // If no users have values, return empty treemap
    if (usersWithValues.length === 0) {
      return {
        name: "root",
        children: [],
      };
    }

    // Extract raw values from filtered users
    const rawValues = usersWithValues.map((user) => {
      switch (selectedOption) {
        case "score":
          return user.score;
        case "points":
          return user.earnedPoints;
        case "actions":
          return user.totalActions;
        default:
          return user.score;
      }
    });

    // Apply sqrt transformation to get better tile sizes
    const transformedValues = transformValues(rawValues, "sqrt");

    return {
      name: "root",
      children: usersWithValues.map((user, index) => {
        // Find original rank from full user list
        const originalRank =
          users.findIndex((u) => u.twitterUserId === user.twitterUserId) + 1;

        return {
          name: user.username || `User ${user.twitterUserId.slice(0, 6)}`,
          value: transformedValues[index],
          user: user,
          rank: originalRank,
          sortBy: selectedOption,
        };
      }),
    };
  }, [users, selectedOption]);

  return (
    <div className="w-full">
      <div
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4"
        style={{
          gap: "clamp(0.75rem, 2vw, 0rem)",
        }}
      >
        <div
          className="flex items-center"
          style={{ gap: "clamp(0.5rem, 1vw, 0.5rem)" }}
        >
          <Grid3X3
            className="text-purple-400"
            style={{
              width: "clamp(16px, 2vw, 20px)",
              height: "clamp(16px, 2vw, 20px)",
            }}
          />
          <h3
            className="text-white font-bold"
            style={{ fontSize: "clamp(1rem, 1.5vw + 0.5rem, 1.125rem)" }}
          >
            TOP GRIND Leaders
          </h3>
        </div>
        {onOptionChange && (
          <HeatmapSelector
            selectedOption={selectedOption}
            onChange={onOptionChange}
          />
        )}
      </div>
      <div className="w-full" style={{ height: `${containerHeight}px` }}>
        <div className="relative w-full h-full">
          <ResponsiveTreeMapHtml
            data={treemapData}
            identity="name"
            value="value"
            tile="squarify"
            leavesOnly={true}
            innerPadding={containerWidth < 640 ? 1 : 2}
            outerPadding={0}
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
            labelSkipSize={0}
            enableLabel={false}
            enableParentLabel={false}
            colors={{ scheme: "nivo" }}
            borderWidth={1}
            borderColor="rgba(255, 255, 255, 0.32)"
            nodeComponent={CustomTreemapNode}
            isInteractive={true}
          />
        </div>
      </div>
    </div>
  );
};
