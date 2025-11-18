"use client";

import { MyWallet } from "@/components/my-account/my-wallet";
import { MySocials } from "@/components/my-account/my-socials";
import { LogoutButton } from "@/components/my-account/logout-button";
import { useGetAIPreferences } from "@/hooks/get-ai-preferences";
import { Switch } from "@/components/ui/switch";
import { Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useQueryClient, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

export function IntegrationsTab() {
  const queryClient = useQueryClient();
  const { query, mutation } = useGetAIPreferences();

  const myInfo = useQuery({
    queryKey: ["myInfo"],
    queryFn: async () => {
      const res = await fetch(`/api/auth/me`, { method: "GET" });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || err.message || "Failed to load user");
      }
      return await res.json();
    },
  });

  const twitterUsername = myInfo.data?.data?.twitterUsername;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Left Column - Socials */}
      <div className="flex flex-col gap-6">
        <MySocials
          twitterUsername={twitterUsername}
          isLoading={myInfo.isLoading}
        />
      </div>

      {/* Right Column - Wallets and Integrations */}
      <div className="flex flex-col gap-6">
        <div className="p-4 bg-gray-900/50 rounded-xl border border-white/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Tooltip>
                <TooltipTrigger asChild className="hidden md:flex">
                  <button className="flex items-center gap-2 text-sm font-medium">
                    <span>Smart Campaign Posting</span>
                    <Info className="h-3.5 w-3.5 text-gray-400" />
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="max-w-[240px]">
                    Enable AI to automatically create and post engaging content
                    for you in AI-powered campaigns
                  </p>
                </TooltipContent>
              </Tooltip>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="md:hidden">Smart Campaign Posting</span>
                <Switch
                  checked={query.data?.data?.participantAiPostingEnabled}
                  disabled={query.isPending || mutation.isPending}
                  onCheckedChange={async (checked) => {
                    const previousData = query.data;

                    queryClient.setQueryData(
                      ["get-ai-preference"],
                      (old: unknown) => {
                        const oldData = old as
                          | {
                              data?: {
                                participantAiPostingEnabled?: boolean;
                              };
                            }
                          | undefined;
                        return {
                          ...oldData,
                          data: {
                            ...oldData?.data,
                            participantAiPostingEnabled: checked,
                          },
                        };
                      },
                    );

                    try {
                      await mutation.mutateAsync(checked);

                      if (checked) {
                        toast.success("Smart Campaign Posting enabled");
                      } else {
                        toast.success("Smart Campaign Posting disabled");
                      }
                    } catch (error) {
                      console.error("Failed to update AI preferences:", error);
                      toast.error(
                        "Failed to update setting. Please try again.",
                      );

                      queryClient.setQueryData(
                        ["get-ai-preference"],
                        previousData,
                      );
                    }
                  }}
                />
              </div>
              <p className="text-xs text-gray-400 md:hidden">
                Enable AI to automatically create and post engaging content for
                you in AI-powered campaigns
              </p>
            </div>
          </div>
        </div>
        <MyWallet />
        <div className="flex flex-col gap-4">
          <h4 className="text-base sm:text-lg font-bold">Integrations</h4>
          <LogoutButton setIsOpen={() => {}} />
        </div>
      </div>
    </div>
  );
}
