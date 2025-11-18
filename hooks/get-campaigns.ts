import { useQuery } from "@tanstack/react-query";
import { getCampaigns } from "@/lib/api";

export function useGetCampaigns(page?: number, pageSize?: number) {
  return useQuery({
    queryKey: ["get-all-campaigns", page, pageSize],
    queryFn: () => getCampaigns(page, pageSize),
  });
}

interface UseGetAllCampaignsProps {
  enabled?: boolean;
  page?: number;
  pageSize?: number;
}

export function useGetAllCampaigns(props: UseGetAllCampaignsProps = {}) {
  return useQuery({
    enabled: props.enabled ?? true,
    queryKey: ["get-all-campaigns", props.page, props.pageSize],
    queryFn: () => getCampaigns(props.page ?? 1, props.pageSize ?? 1000),
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
    gcTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
  });
}
