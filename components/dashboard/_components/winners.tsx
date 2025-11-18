"use client";

import { Campaign, Winner } from "@/app/types";
import { getCurrencyDisplay, formatTokenAmount } from "@/lib/campaign";
import { useGetTop3 } from "@/hooks/get-top-3";
import { Spinner } from "@/components/ui/spinner";
import { ProfileAvatar } from "@/components/ui/profile-avatar";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty";

export default function Winners({ campaign }: { campaign: Campaign }) {
  const { data, isLoading } = useGetTop3(campaign.id);
  const top3: Winner[] = data?.data || [];

  return (
    <div className="w-full max-w-[1130px] flex flex-col items-center justify-center gap-12 px-4 sm:px-6 md:px-8">
      <div className="max-w-md w-full space-y-6 sm:space-y-8">
        <h2 className="text-center text-3xl sm:text-4xl font-bold bg-linear-to-r from-white to-white/80 bg-clip-text text-transparent">
          Top 3 Grinders
        </h2>

        <div className="relative bg-linear-to-br from-[#2dffb5] to-[#9747ff] p-px rounded-[24px] shadow-2xl shadow-purple-500/20">
          <div className="bg-linear-to-b from-zinc-950 to-black px-4 sm:px-6 py-8 sm:py-10 rounded-[23px]">
            {isLoading ? (
              <div className="flex justify-center items-center py-16">
                <Spinner className="h-12 w-12 text-[#9747ff]" />
              </div>
            ) : top3.length === 0 ? (
              <Empty className="py-16 border-0">
                <EmptyHeader>
                  <EmptyTitle>Updated Soon</EmptyTitle>
                </EmptyHeader>
              </Empty>
            ) : (
              <>
                <div className="flex items-center justify-center w-full mb-8 sm:mb-10">
                  <div className="flex items-end justify-center gap-3 sm:gap-4 md:gap-6">
                    {top3[1] && (
                      <div
                        className="flex items-center gap-3 sm:gap-4 flex-col group transition-transform hover:scale-105 cursor-pointer"
                        onClick={() =>
                          window.open(
                            `https://x.com/${top3[1].user.twitterUsername}`,
                            "_blank",
                          )
                        }
                      >
                        <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-linear-to-br from-yellow-400 to-amber-500 p-0.5 shadow-lg shadow-yellow-500/30">
                          <ProfileAvatar
                            username={top3[1].user.twitterUsername}
                            size={64}
                            className="w-full h-full rounded-full object-cover"
                          />
                          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-linear-to-br from-yellow-400 to-amber-500 flex items-center justify-center shadow-md">
                            <p className="text-zinc-900 text-sm font-bold">2</p>
                          </div>
                        </div>
                        <div className="space-y-0.5 text-center max-w-[80px] sm:max-w-[100px]">
                          <p className="text-white font-bold text-xs sm:text-sm truncate">
                            @{top3[1].user.twitterUsername}
                          </p>
                          <p className="text-muted-foreground text-xs truncate">
                            {top3[1].totalActions} actions
                          </p>
                        </div>
                      </div>
                    )}

                    {top3[0] && (
                      <div
                        className="flex items-center pb-4 sm:pb-6 gap-3 sm:gap-4 flex-col group transition-transform hover:scale-105 cursor-pointer"
                        onClick={() =>
                          window.open(
                            `https://x.com/${top3[0].user.twitterUsername}`,
                            "_blank",
                          )
                        }
                      >
                        <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-linear-to-br from-yellow-400 to-amber-500 p-0.5 shadow-xl shadow-yellow-500/40">
                          <ProfileAvatar
                            username={top3[0].user.twitterUsername}
                            size={80}
                            className="w-full h-full rounded-full object-cover"
                          />
                          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-linear-to-br from-yellow-400 to-amber-500 flex items-center justify-center shadow-lg">
                            <p className="text-zinc-900 text-base font-bold">
                              1
                            </p>
                          </div>
                        </div>
                        <div className="space-y-0.5 text-center max-w-[90px] sm:max-w-[120px]">
                          <p className="text-white font-bold text-sm sm:text-base truncate">
                            @{top3[0].user.twitterUsername}
                          </p>
                          <p className="text-muted-foreground text-xs truncate">
                            {top3[0].totalActions} actions
                          </p>
                        </div>
                      </div>
                    )}

                    {top3[2] && (
                      <div
                        className="flex items-center gap-3 sm:gap-4 flex-col group transition-transform hover:scale-105 cursor-pointer"
                        onClick={() =>
                          window.open(
                            `https://x.com/${top3[2].user.twitterUsername}`,
                            "_blank",
                          )
                        }
                      >
                        <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-linear-to-br from-yellow-400 to-amber-500 p-0.5 shadow-lg shadow-yellow-500/30">
                          <ProfileAvatar
                            username={top3[2].user.twitterUsername}
                            size={64}
                            className="w-full h-full rounded-full object-cover"
                          />
                          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-linear-to-br from-yellow-400 to-amber-500 flex items-center justify-center shadow-md">
                            <p className="text-zinc-900 text-sm font-bold">3</p>
                          </div>
                        </div>
                        <div className="space-y-0.5 text-center max-w-[80px] sm:max-w-[100px]">
                          <p className="text-white font-bold text-xs sm:text-sm truncate">
                            @{top3[2].user.twitterUsername}
                          </p>
                          <p className="text-muted-foreground text-xs truncate">
                            {top3[2].totalActions} actions
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  {top3.map((item, index) => {
                    const rankConfig = [
                      {
                        badgeBg: "bg-linear-to-br from-yellow-400 to-amber-500",
                        avatarBg:
                          "bg-linear-to-br from-yellow-100 to-yellow-200",
                        ringColor:
                          "ring-yellow-400/30 group-hover:ring-yellow-400/50",
                      },
                      {
                        badgeBg: "bg-linear-to-br from-yellow-400 to-amber-500",
                        avatarBg:
                          "bg-linear-to-br from-yellow-100 to-yellow-200",
                        ringColor:
                          "ring-yellow-400/30 group-hover:ring-yellow-400/50",
                      },
                      {
                        badgeBg: "bg-linear-to-br from-yellow-400 to-amber-500",
                        avatarBg:
                          "bg-linear-to-br from-yellow-100 to-yellow-200",
                        ringColor:
                          "ring-yellow-400/30 group-hover:ring-yellow-400/50",
                      },
                    ];

                    const config = rankConfig[index];

                    return (
                      <div
                        key={`${item.user.twitterUsername}-${index}`}
                        className="relative overflow-hidden bg-linear-to-r from-[#9747FF]/10 via-[#9747FF]/5 to-transparent flex items-center rounded-full justify-between px-5 py-3 border border-[#9747FF]/20 hover:border-[#9747FF]/40 transition-all duration-300 hover:shadow-lg hover:shadow-[#9747FF]/10 group cursor-pointer"
                        onClick={() =>
                          window.open(
                            `https://x.com/${item.user.twitterUsername}`,
                            "_blank",
                          )
                        }
                      >
                        <div className="flex items-center gap-4 min-w-0 flex-1">
                          <div
                            className={`flex items-center justify-center w-6 h-6 rounded-full ${config.badgeBg} shadow-md shrink-0`}
                          >
                            <p className="text-xs font-bold text-zinc-900">
                              {index + 1}
                            </p>
                          </div>

                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <ProfileAvatar
                              username={item.user.twitterUsername}
                              size={40}
                              className={`relative w-10 h-10 rounded-full ring-2 ${config.ringColor} transition-all object-cover shrink-0`}
                            />
                            <p className="text-white font-medium truncate min-w-0">
                              @{item.user.twitterUsername}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center flex-col">
                          <p className="text-lg font-bold bg-linear-to-r from-white to-white/90 bg-clip-text text-transparent">
                            {formatTokenAmount(
                              item.totalEarnedTokens,
                              campaign.tokenTicker,
                              campaign.rewardCurrency,
                            )}
                          </p>
                          <p className="text-muted-foreground text-xs font-medium">
                            {getCurrencyDisplay(
                              campaign.tokenTicker,
                              campaign.rewardCurrency,
                            )}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
