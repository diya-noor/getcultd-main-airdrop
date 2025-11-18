import { useQuery } from "@tanstack/react-query";
import type { MindshareProjectDetailsResponse } from "@/app/types";

export const useGetMindshareProjectDetails = (
  projectId: string,
  timeWindows?: string[]
) => {
  const queryParams = new URLSearchParams();
  if (timeWindows && timeWindows.length > 0) {
    queryParams.set("timeWindows", timeWindows.join(","));
  }

  const queryString = queryParams.toString();
  const url = `/api/mindshare/projects/${projectId}${
    queryString ? `?${queryString}` : ""
  }`;

  return useQuery<MindshareProjectDetailsResponse>({
    queryKey: ["mindshare-project-details", projectId, timeWindows],
    queryFn: async () => {
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error("Failed to fetch project details");
      }
      const json = await res.json();
      return json.data;
    },
    enabled: !!projectId,
  });
};
