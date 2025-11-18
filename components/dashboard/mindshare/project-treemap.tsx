"use client";

import React, {
  useMemo,
  useState,
  useEffect,
  useCallback,
  Activity,
} from "react";
import { Grid3X3 } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { ResponsiveTreeMapHtml } from "@nivo/treemap";
import { TimeWindow, Project } from "./types";
import { ProjectTreemapNode } from "./project-treemap-node";
import { useGetMindshareHeatmap } from "@/hooks/get-mindshare-heatmap";
import type { MindshareHeatmapProject } from "@/app/types";
import { ProjectDetailsModal } from "@/components/modals/project-details-modal";

interface ProjectTreemapProps {
  timeWindow: TimeWindow;
}

function transformValues(
  values: number[],
  method = "linear",
  totalArea = 10000,
) {
  let transformed;

  switch (method) {
    case "log":
      transformed = values.map((v) => Math.log1p(v));
      break;
    case "sqrt":
      transformed = values.map((v) => Math.sqrt(v));
      break;
    default:
      transformed = [...values];
  }

  const sum = transformed.reduce((a, b) => a + b, 0);
  return transformed.map((v) => (v / sum) * totalArea);
}

// Convert API project data to internal Project format
function convertToProject(
  apiProject: MindshareHeatmapProject,
  timeWindow: TimeWindow,
): Project {
  return {
    projectId: apiProject.projectId,
    projectName: apiProject.projectHandle,
    projectHandle: apiProject.projectHandle,
    profileImageUrl: apiProject.profileImageUrl,
    timeWindow,
    mindsharePct: apiProject.mindsharePercentage,
    totalEngagement: apiProject.totalEngagement,
    uniqueAuthors: apiProject.uniqueAuthors,
    avgEngagementPerAuthor: apiProject.averageEngagementPerAuthor,
    avgEngagementPerView: apiProject.averageEngagementPerView,
    tweetsCount: apiProject.tweetsCount,
    momentumPct: apiProject.momentumPercentage,
    lastUpdated: new Date().toISOString(),
  };
}

export const ProjectTreemap: React.FC<ProjectTreemapProps> = ({
  timeWindow,
}) => {
  const getInitialWidth = useCallback(() => {
    if (typeof window === "undefined") return 1024;
    return window.innerWidth;
  }, []);

  const [containerWidth, setContainerWidth] = useState(getInitialWidth);
  const [selectedTier, setSelectedTier] = useState<
    "top20" | "21-50" | "51-100"
  >("top20");
  const [isResizing, setIsResizing] = useState(false);
  const [selectedProject, setSelectedProject] = useState<{
    projectId: string;
    projectHandle: string;
    profileImageUrl: string | null;
  } | null>(null);

  // Fetch heatmap data from API (returns all three buckets in one response)
  const { data: heatmapData, isLoading } = useGetMindshareHeatmap({
    timeWindow,
  });

  // Extract projects from each bucket
  const top20Projects = useMemo(() => {
    const bucket = heatmapData?.buckets?.find(
      (b) => b.rankStart === 1 && b.rankEnd === 20,
    );
    if (!bucket?.projects) return [];
    return bucket.projects.map((p) => convertToProject(p, timeWindow));
  }, [heatmapData, timeWindow]);

  const tier2150Projects = useMemo(() => {
    const bucket = heatmapData?.buckets?.find(
      (b) => b.rankStart === 21 && b.rankEnd === 50,
    );
    if (!bucket?.projects) return [];
    return bucket.projects.map((p) => convertToProject(p, timeWindow));
  }, [heatmapData, timeWindow]);

  const tier51100Projects = useMemo(() => {
    const bucket = heatmapData?.buckets?.find(
      (b) => b.rankStart === 51 && b.rankEnd === 100,
    );
    if (!bucket?.projects) return [];
    return bucket.projects.map((p) => convertToProject(p, timeWindow));
  }, [heatmapData, timeWindow]);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const updateWidth = () => {
      setIsResizing(true);
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setContainerWidth(window.innerWidth);
        setIsResizing(false);
      }, 250);
    };

    window.addEventListener("resize", updateWidth);
    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", updateWidth);
    };
  }, []);

  useEffect(() => {
    if (selectedTier === "21-50" && tier2150Projects.length === 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelectedTier("top20");
    } else if (selectedTier === "51-100" && tier51100Projects.length === 0) {
      setSelectedTier("top20");
    }
  }, [selectedTier, tier2150Projects.length, tier51100Projects.length]);

  const handleProjectClick = useCallback(
    (
      projectId: string,
      projectHandle: string,
      profileImageUrl: string | null,
    ) => {
      setSelectedProject({ projectId, projectHandle, profileImageUrl });
    },
    [],
  );

  // Create a function to generate treemap data for a tier
  const createTreemapData = useCallback(
    (projects: Project[], tierOffset: number) => {
      if (projects.length === 0) {
        return {
          name: "root",
          children: [],
        };
      }

      const projectsWithValues = projects.filter(
        (project) => project.mindsharePct > 0,
      );

      if (projectsWithValues.length === 0) {
        return {
          name: "root",
          children: [],
        };
      }

      const rawValues = projectsWithValues.map(
        (project) => project.mindsharePct,
      );
      const transformedValues = transformValues(rawValues, "sqrt");

      return {
        name: "root",
        children: projectsWithValues.map((project, index) => ({
          name: project.projectName,
          value: transformedValues[index],
          project: project,
          rank: tierOffset + index + 1,
          screenWidth: containerWidth,
          onProjectClick: handleProjectClick,
        })),
      };
    },
    [containerWidth, handleProjectClick],
  );

  // Pre-generate treemap data for all three tiers
  const top20TreemapData = useMemo(
    () => createTreemapData(top20Projects, 0),
    [top20Projects, createTreemapData],
  );
  const tier2150TreemapData = useMemo(
    () => createTreemapData(tier2150Projects, 20),
    [tier2150Projects, createTreemapData],
  );
  const tier51100TreemapData = useMemo(
    () => createTreemapData(tier51100Projects, 50),
    [tier51100Projects, createTreemapData],
  );

  if (isLoading) {
    return (
      <div className="w-full">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 mb-4">
          <div className="flex items-center gap-2">
            <Grid3X3 className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />
            <h3 className="text-white text-base sm:text-lg font-bold">
              Project Mindshare Rankings
            </h3>
          </div>
        </div>
        <div className="flex items-center justify-center bg-[rgba(255,255,255,0.03)] border border-[#FFFFFF52] rounded-lg h-[828px]">
          <Spinner className="h-12 w-12 text-purple-400" />
        </div>
      </div>
    );
  }

  const hasTier2150Data = tier2150Projects.length > 0;
  const hasTier51100Data = tier51100Projects.length > 0;

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 mb-2">
        <div className="flex items-center gap-2">
          <Grid3X3 className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400" />
          <h3 className="text-white text-base sm:text-lg font-bold">
            Project Mindshare Rankings
          </h3>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setSelectedTier("top20")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              selectedTier === "top20"
                ? "bg-purple-600 text-white"
                : "bg-white/5 text-white/60 hover:bg-white/10"
            }`}
          >
            Top 20
          </button>
          {hasTier2150Data && (
            <button
              onClick={() => setSelectedTier("21-50")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedTier === "21-50"
                  ? "bg-purple-600 text-white"
                  : "bg-white/5 text-white/60 hover:bg-white/10"
              }`}
            >
              21-50
            </button>
          )}
          {hasTier51100Data && (
            <button
              onClick={() => setSelectedTier("51-100")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedTier === "51-100"
                  ? "bg-purple-600 text-white"
                  : "bg-white/5 text-white/60 hover:bg-white/10"
              }`}
            >
              51-100
            </button>
          )}
        </div>
      </div>

      <div className="w-full h-[828px]">
        <div className="relative w-full h-full">
          {/* Render all three tiers, but only show the selected one using Activity */}
          <Activity mode={selectedTier === "top20" ? "visible" : "hidden"}>
            <ResponsiveTreeMapHtml
              data={top20TreemapData}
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
              animate={containerWidth >= 1024 && !isResizing}
              motionConfig="gentle"
              nodeComponent={ProjectTreemapNode}
              isInteractive={true}
            />
          </Activity>

          {hasTier2150Data && (
            <Activity mode={selectedTier === "21-50" ? "visible" : "hidden"}>
              <ResponsiveTreeMapHtml
                data={tier2150TreemapData}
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
                animate={containerWidth >= 1024 && !isResizing}
                motionConfig="gentle"
                nodeComponent={ProjectTreemapNode}
                isInteractive={true}
              />
            </Activity>
          )}

          {hasTier51100Data && (
            <Activity mode={selectedTier === "51-100" ? "visible" : "hidden"}>
              <ResponsiveTreeMapHtml
                data={tier51100TreemapData}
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
                animate={containerWidth >= 1024 && !isResizing}
                motionConfig="gentle"
                nodeComponent={ProjectTreemapNode}
                isInteractive={true}
              />
            </Activity>
          )}
        </div>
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
