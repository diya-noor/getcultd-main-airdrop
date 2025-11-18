import { Skeleton } from "@/components/ui/skeleton";

export const CampaignCardSkeleton = () => (
  <div className="p-4 border border-muted/30 rounded-lg bg-[rgba(255,255,255,0.03)]">
    <div className="flex items-center gap-3 mb-3">
      <Skeleton className="h-12 w-12 rounded-full bg-white/10" />
      <div className="flex-1">
        <Skeleton className="h-5 w-32 mb-2 bg-white/10" />
        <Skeleton className="h-4 w-20 bg-white/10" />
      </div>
    </div>
    <div className="grid grid-cols-2 gap-2 text-sm my-3 ms-14">
      <div>
        <Skeleton className="h-4 w-24 mb-2 bg-white/10" />
        <Skeleton className="h-6 w-32 bg-white/10" />
      </div>
    </div>
    <div className="flex justify-between gap-4">
      <Skeleton className="h-10 w-32 bg-white/10" />
      <div className="text-right">
        <Skeleton className="h-4 w-16 mb-1 bg-white/10" />
        <Skeleton className="h-3 w-24 bg-white/10" />
      </div>
    </div>
  </div>
);
