import { User, Tile } from "./types";
import { HeatmapSortOption } from "./heatmap-selector";

export const generateTreemapLayout = (
  users: User[],
  containerWidth: number,
  containerHeight?: number,
  sortBy: HeatmapSortOption = "score",
): Tile[] => {
  if (users.length === 0) return [];

  // Use containerWidth for both if height not provided (backward compatibility)
  const width = containerWidth;
  const height = containerHeight || containerWidth;

  // Get the value to use for area calculation based on sorting criteria
  const getValue = (user: User): number => {
    switch (sortBy) {
      case "score":
        return user.score;
      case "points":
        return user.earnedPoints;
      case "actions":
        return user.totalActions;
      default:
        return user.score;
    }
  };

  // Calculate proportional areas based on selected sorting criteria
  const totalValue = users.reduce((sum, user) => sum + getValue(user), 0);
  const totalArea = width * height;

  const tiles = users.map((user, index) => {
    const userValue = getValue(user);
    const proportion = userValue / totalValue;

    // Apply square root scaling to make differences less dramatic
    const scaledProportion = Math.sqrt(proportion);
    const totalScaledProportions = users.reduce(
      (sum, u) => sum + Math.sqrt(getValue(u) / totalValue),
      0,
    );
    const normalizedProportion = scaledProportion / totalScaledProportions;

    const area = totalArea * normalizedProportion;

    // Ensure minimum size to accommodate all user info and stats without overflow
    const minTileWidth = 140; // Increased to fit avatar + rank + username + stats
    const minTileHeight = 100; // Increased to fit avatar + score + monthly + weekly stats
    const minArea = minTileWidth * minTileHeight;
    const adjustedArea = Math.max(area, minArea);

    return {
      user,
      area: adjustedArea,
      rank: index + 1,
    };
  });

  // Treemap algorithm - recursive subdivision optimized for no gaps
  const treemapLayout = (
    items: Tile[],
    x: number,
    y: number,
    width: number,
    height: number,
  ): Tile[] => {
    if (items.length === 0) return [];
    if (items.length === 1) {
      // Always use full allocated space to prevent gaps
      return [
        {
          ...items[0],
          x,
          y,
          width,
          height,
        },
      ];
    }

    const totalArea = items.reduce((sum, item) => sum + item.area, 0);
    const availableArea = width * height;
    const scale = availableArea / totalArea;

    // Scale areas to fit available space
    const scaledItems = items.map((item: Tile) => ({
      ...item,
      area: item.area * scale,
    }));

    // Split into two groups with better aspect ratio consideration
    const mid = Math.floor(scaledItems.length / 2);
    const group1 = scaledItems.slice(0, mid);
    const group2 = scaledItems.slice(mid);

    const group1Area = group1.reduce((sum, item) => sum + item.area, 0);
    const group2Area = group2.reduce((sum, item) => sum + item.area, 0);

    // Decide split direction based on aspect ratio optimization
    const currentAspectRatio = width / height;
    const splitVertically = currentAspectRatio > 1.2; // More conservative splitting

    if (splitVertically) {
      const group1Width = (group1Area / (group1Area + group2Area)) * width;
      const group2Width = width - group1Width;

      return [
        ...treemapLayout(group1, x, y, group1Width, height),
        ...treemapLayout(group2, x + group1Width, y, group2Width, height),
      ];
    } else {
      const group1Height = (group1Area / (group1Area + group2Area)) * height;
      const group2Height = height - group1Height;

      return [
        ...treemapLayout(group1, x, y, width, group1Height),
        ...treemapLayout(group2, x, y + group1Height, width, group2Height),
      ];
    }
  };

  const result = treemapLayout(tiles, 0, 0, width, height);

  // Eliminate gaps by ensuring tiles perfectly tile the space
  const gapFreeResult = result.map((item) => {
    const x = Math.round(item.x!);
    const y = Math.round(item.y!);
    let itemWidth = Math.round(item.width!);
    let itemHeight = Math.round(item.height!);

    // Ensure tiles at the right edge extend to container width
    if (x + itemWidth >= width - 1) {
      itemWidth = width - x;
    }

    // Ensure tiles at the bottom edge extend to container height
    if (y + itemHeight >= height - 1) {
      itemHeight = height - y;
    }

    return {
      ...item,
      x,
      y,
      width: itemWidth,
      height: itemHeight,
    };
  });

  return gapFreeResult;
};
