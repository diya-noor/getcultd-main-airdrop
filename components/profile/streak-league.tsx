"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Progress } from "../ui/progress";
import { StreakCalendar } from "./streak-calendar";
import { StreakFreezerModal } from "../modals/streak-freezer-modal";
import { MilestoneChestModal } from "../modals/milestone-chest-modal";
import { SocialCardModal } from "../modals/social-card-modal";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { transformStreakCalendarToActivities } from "@/lib/utils/streak-api-helpers";
import { formatRewardText } from "@/lib/utils/format-reward-text";
import { useGetStreaksCalendar } from "@/hooks/get-streaks-calendar";
import { useGetStreaksInventory } from "@/hooks/get-streaks-inventory";
import { useGetStreaksMe } from "@/hooks/get-streaks-me";
import { useGetStreaksMilestones } from "@/hooks/get-streaks-milestones";
import { useGetStreaksLeaderboard } from "@/hooks/get-streaks-leaderboard";
import { StreakLeaderboard } from "./streak-leaderboard";
import { Spinner } from "@/components/ui/spinner";

export function StreakLeague() {
  const [freezerModalOpen, setFreezerModalOpen] = useState(false);
  const [milestoneModalOpen, setMilestoneModalOpen] = useState(false);
  const [socialCardModalOpen, setSocialCardModalOpen] = useState(false);
  const [socialCardType, setSocialCardType] = useState<"goal" | "calendar">(
    "goal"
  );

  const today = new Date();
  const currentMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
  const [selectedMonth, setSelectedMonth] = useState<string>(currentMonth);

  // Calculate previous and next months
  const getPreviousMonth = (monthStr: string) => {
    const [year, month] = monthStr.split("-").map(Number);
    const date = new Date(year, month - 1, 1);
    date.setMonth(date.getMonth() - 1);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
  };

  const getNextMonth = (monthStr: string) => {
    const [year, month] = monthStr.split("-").map(Number);
    const date = new Date(year, month - 1, 1);
    date.setMonth(date.getMonth() + 1);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
  };

  const previousMonth = getPreviousMonth(selectedMonth);
  const nextMonth = getNextMonth(selectedMonth);

  // Fetch data for current, previous, and next months
  const { data: streaksData, isLoading: streaksLoading } =
    useGetStreaksCalendar(selectedMonth);
  const { data: prevMonthData, isLoading: prevMonthLoading } =
    useGetStreaksCalendar(previousMonth);
  const { data: nextMonthData, isLoading: nextMonthLoading } =
    useGetStreaksCalendar(nextMonth);

  const { data: inventoryData, isLoading: inventoryLoading } =
    useGetStreaksInventory();

  const { data: streaksMeData, isLoading: streaksMeLoading } =
    useGetStreaksMe();

  const { data: milestonesData, isLoading: milestonesLoading } =
    useGetStreaksMilestones();

  const { data: leaderboardData, isLoading: leaderboardLoading } =
    useGetStreaksLeaderboard();

  const isLoading = inventoryLoading || streaksMeLoading || milestonesLoading;

  // Combine activities from all three months
  const currentMonthActivities = streaksData?.data
    ? transformStreakCalendarToActivities(streaksData.data)
    : [];
  const prevMonthActivities = prevMonthData?.data
    ? transformStreakCalendarToActivities(prevMonthData.data)
    : [];
  const nextMonthActivities = nextMonthData?.data
    ? transformStreakCalendarToActivities(nextMonthData.data)
    : [];

  const activities = [
    ...prevMonthActivities,
    ...currentMonthActivities,
    ...nextMonthActivities,
  ];

  // Use API data for calendar stats
  const calendarStatus =
    streaksData?.data?.currentMonthStreak?.status ?? "Getting Started";
  const daysThisMonth = streaksData?.data?.currentMonthStreak?.daysGround ?? 0;
  const totalDaysInMonth =
    streaksData?.data?.currentMonthStreak?.totalDaysInMonth ?? 0;

  // Use /me endpoint for overall streak data
  const currentStreak = streaksMeData?.data?.currentStreak?.dayCount ?? 0;
  const totalStreakDays = streaksMeData?.data?.totalStreakDays ?? 0;
  const streakFromDate = streaksMeData?.data?.currentStreak?.fromDate ?? null;
  const streakToDate = streaksMeData?.data?.currentStreak?.toDate ?? null;
  const isStreakActive = streaksMeData?.data?.currentStreak?.isActive ?? false;

  // Get freezer data from inventory endpoint
  const freezerCount = inventoryData?.data?.freezers?.available ?? 0;
  const freezersUsed = inventoryData?.data?.freezers?.used ?? 0;
  const freezersEarned = inventoryData?.data?.freezers?.earned ?? 0;

  // Get token data from inventory endpoint
  const tokensAvailable = inventoryData?.data?.tokens?.available ?? 0;
  const tokensEarned = inventoryData?.data?.tokens?.earned ?? 0;
  const tokensClaimed = inventoryData?.data?.tokens?.claimed ?? 0;

  // Get milestones from API
  const achievedMilestones = milestonesData?.data?.achieved ?? [];
  const upcomingMilestones = milestonesData?.data?.upcoming ?? [];
  const nextMilestone =
    upcomingMilestones[0] ?? streaksMeData?.data?.nextMilestone ?? null;

  // Build progress bar milestones from API data
  const allMilestones = [
    ...achievedMilestones.map((m) => m.dayCount),
    ...upcomingMilestones.map((m) => m.dayCount),
    // Add nextMilestone from /me endpoint if not in upcomingMilestones
    ...(streaksMeData?.data?.nextMilestone &&
    !upcomingMilestones.some(
      (m) => m.dayCount === streaksMeData.data.nextMilestone?.dayCount
    )
      ? [streaksMeData.data.nextMilestone.dayCount]
      : []),
  ].sort((a, b) => a - b);

  // Get milestones for progress bar - adaptively show context around current streak
  const getProgressBarMilestones = () => {
    if (allMilestones.length === 0) return [];

    // Remove duplicates and sort
    const uniqueMilestones = [...new Set(allMilestones)].sort((a, b) => a - b);

    // Special case: If streak is below first milestone, show first 3
    if (currentStreak < uniqueMilestones[0]) {
      return uniqueMilestones.slice(0, Math.min(3, uniqueMilestones.length));
    }

    // Find position: where does current streak fit in the milestone list?
    // Find the index of the first milestone greater than current streak
    const nextMilestoneIndex = uniqueMilestones.findIndex(
      (m) => m > currentStreak
    );

    // If current streak is beyond all milestones, show last 4
    if (nextMilestoneIndex === -1) {
      return uniqueMilestones.slice(-Math.min(4, uniqueMilestones.length));
    }

    // We want to show 2 milestones before current position and 2 after
    // Current streak is between milestones at indices [nextMilestoneIndex-1, nextMilestoneIndex]

    let start, end;

    if (nextMilestoneIndex <= 1) {
      // 0 or 1 milestone achieved, show from beginning
      start = 0;
      end = Math.min(4, uniqueMilestones.length);
    } else {
      // 2+ milestones achieved, center around current position
      start = Math.max(0, nextMilestoneIndex - 2);
      end = Math.min(start + 4, uniqueMilestones.length);

      // Adjust start if we couldn't get 4 milestones
      if (end - start < 4) {
        start = Math.max(0, end - 4);
      }
    }

    return uniqueMilestones.slice(start, end);
  };

  const progressMilestones = getProgressBarMilestones();

  const handleMilestoneShare = () => {
    setSocialCardType("goal");
    setMilestoneModalOpen(false);
    setSocialCardModalOpen(true);
  };

  const handleCalendarShare = () => {
    setSocialCardType("calendar");
    setSocialCardModalOpen(true);
  };

  // Calculate progress percentage for the bar
  const getProgressPercentage = () => {
    if (progressMilestones.length === 0) return 0;
    if (progressMilestones.length < 2) return 0;

    // The bar always has 3 equal segments (33.33% each)
    const segmentWidth = 100 / 3;
    const has3Milestones = progressMilestones.length === 3;

    // Case 1: Before first milestone (only happens with 3 milestones + spacer)
    if (currentStreak < progressMilestones[0]) {
      // Progress from 0 to first milestone fills first segment (0-33%)
      const progressRatio = currentStreak / progressMilestones[0];
      return progressRatio * segmentWidth;
    }

    // Case 2: At or beyond last milestone
    if (currentStreak >= progressMilestones[progressMilestones.length - 1]) {
      return 100;
    }

    // Case 3: Between milestones
    // Find which milestone segment we're in
    let segmentIndex = 0;
    for (let i = 0; i < progressMilestones.length - 1; i++) {
      if (
        currentStreak >= progressMilestones[i] &&
        currentStreak < progressMilestones[i + 1]
      ) {
        segmentIndex = i;
        break;
      }
    }

    const segmentStart = progressMilestones[segmentIndex];
    const segmentEnd = progressMilestones[segmentIndex + 1];

    // How far through this segment are we? (0 to 1)
    const progressInSegment =
      (currentStreak - segmentStart) / (segmentEnd - segmentStart);

    // For 3 milestones: segments are [0->m1], [m1->m2], [m2->m3]
    // but visually [spacer,m1,m2,m3] so segment 0 maps to visual segment 1
    // For 4 milestones: segments are [m1->m2], [m2->m3], [m3->m4]
    // visually [m1,m2,m3,m4] so segment 0 maps to visual segment 0
    const visualSegmentIndex = has3Milestones ? segmentIndex + 1 : segmentIndex;

    return visualSegmentIndex * segmentWidth + progressInSegment * segmentWidth;
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <Spinner className="h-12 w-12 text-[#9747ff]" />
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-7xl mx-auto">
        {/* First Column */}
        <div className="flex flex-col gap-6 lg:col-span-4">
          <Card className="p-4 sm:p-6 relative">
            {!isStreakActive && currentStreak > 0 && (
              <div className="absolute top-2 right-2 bg-red-500/10 text-red-500 text-xs font-medium px-2 py-1 rounded-md border border-red-500/20">
                Inactive
              </div>
            )}
            <div className="flex items-center justify-between gap-3 sm:gap-6">
              <div className="flex flex-col items-center">
                <h4 className="text-5xl sm:text-7xl font-bold tabular-nums">
                  {currentStreak}
                </h4>
                <p className="text-lg sm:text-2xl font-bold mt-2 text-center">
                  Day Streak!
                </p>
                {streakFromDate && streakToDate && (
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1 text-center">
                    {new Date(streakFromDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}{" "}
                    -{" "}
                    {new Date(streakToDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                )}
              </div>
              <p className="text-5xl sm:text-7xl">🏆</p>
            </div>
          </Card>

          <Card className="p-4 sm:p-6">
            <h4 className="text-base sm:text-lg font-semibold mb-8 sm:mb-10">
              Streak Goal
            </h4>
            <div className="relative">
              <div className="flex justify-between mb-3 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full z-10">
                {progressMilestones.length === 3 && <div className="w-0" />}
                {progressMilestones.map((milestone, index) => {
                  const isCurrentStreak = milestone === currentStreak;
                  const isAchieved = currentStreak > milestone;

                  return (
                    <div key={`${milestone}-${index}`} className="relative">
                      {isAchieved && (
                        <span className="absolute bottom-2/5 left-1/2 -translate-x-1/2 text-3xl md:text-5xl mb-1">
                          🔥
                        </span>
                      )}
                      <div
                        className={`px-2 sm:px-3 py-1 sm:py-1.5 border-2 rounded-md z-10 text-xs sm:text-sm font-medium shadow-sm relative ${
                          isCurrentStreak
                            ? "bg-custom-purple text-white border-custom-purple scale-110"
                            : isAchieved
                              ? "bg-background text-foreground border-custom-purple"
                              : "border-foreground/20 bg-background text-foreground/50"
                        }`}
                      >
                        {milestone}
                      </div>
                    </div>
                  );
                })}
              </div>
              <Progress
                value={getProgressPercentage()}
                max={100}
                className="h-4"
                indicatorClassName="bg-custom-purple"
              />
            </div>
          </Card>

          <Tooltip>
            <TooltipTrigger asChild>
              <Card className="p-4 sm:p-6 cursor-help">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="text-5xl sm:text-6xl shrink-0">
                    {currentStreak > 0 ? "🔥" : "❄️"}
                  </div>
                  <p className="text-sm sm:text-base font-medium leading-relaxed">
                    {currentStreak > 0
                      ? "Keep your Perfect Streak fire by showing up and grinding every day!"
                      : "Start your streak today and ignite the fire!"}
                  </p>
                </div>
              </Card>
            </TooltipTrigger>
            <TooltipContent>
              <p className="max-w-xs text-sm">
                {currentStreak > 0
                  ? "Grind daily to maintain your streak and unlock rewards!"
                  : "Begin your journey and build your streak!"}
              </p>
            </TooltipContent>
          </Tooltip>

          <Card className="p-4 sm:p-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex flex-col items-center gap-2 shrink-0">
                <div
                  className={`text-5xl sm:text-6xl ${nextMilestone ? "grayscale" : ""}`}
                >
                  🎁
                </div>
                <p className="text-xs sm:text-sm font-medium">
                  {nextMilestone
                    ? "Locked"
                    : achievedMilestones.length > 0
                      ? "Available"
                      : "None"}
                </p>
              </div>
              <p className="text-sm sm:text-base font-medium leading-relaxed">
                {nextMilestone ? (
                  <>
                    <span className="block sm:inline">Milestone Reward</span>
                    <br className="hidden sm:block" />
                    <span className="block sm:inline">
                      Reach a {nextMilestone.dayCount} day streak to earn{" "}
                      {formatRewardText(nextMilestone.reward)}!
                    </span>
                  </>
                ) : achievedMilestones.length > 0 ? (
                  <>
                    Milestone Reached! <br />
                    You&apos;ve unlocked {achievedMilestones.length} reward
                    {achievedMilestones.length > 1 ? "s" : ""}
                  </>
                ) : (
                  <>
                    No Milestones Yet <br />
                    Keep grinding to unlock rewards!
                  </>
                )}
              </p>
            </div>
          </Card>
        </div>

        {/* Second Column */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="grid grid-cols-2 gap-4">
            <Card
              className="relative overflow-visible cursor-pointer"
              onClick={handleCalendarShare}
              role="button"
              tabIndex={0}
              aria-label="Share calendar achievement"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  handleCalendarShare();
                }
              }}
            >
              <div className="absolute -right-2 -top-2 bg-custom-purple font-bold text-white text-xs rounded-md px-2 sm:px-3 py-1 sm:py-1.5 shadow-lg z-10">
                {calendarStatus}
              </div>
              <CardHeader className="pb-2 pt-6 sm:pt-8">
                <div className="text-4xl sm:text-5xl font-bold flex items-baseline gap-1">
                  <span>{daysThisMonth}</span>
                  <span className="text-sm sm:text-base text-muted-foreground">
                    / {totalDaysInMonth}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="text-sm sm:text-base font-medium text-muted-foreground">
                Days Grinded This Month
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="text-4xl sm:text-5xl font-bold pb-2 pt-6">
                {freezersUsed}
              </CardHeader>
              <CardContent className="text-sm sm:text-base font-medium text-muted-foreground">
                Freezers Used
              </CardContent>
            </Card>
          </div>

          <StreakCalendar
            activities={activities}
            status={calendarStatus}
            daysThisMonth={daysThisMonth}
            selectedMonth={selectedMonth}
            onMonthChange={setSelectedMonth}
            isLoading={streaksLoading || prevMonthLoading || nextMonthLoading}
          />
        </div>

        {/* Third Column */}
        <div className="flex flex-col gap-6 lg:col-span-3">
          <div className="flex flex-col gap-4">
            <Tooltip>
              <TooltipTrigger asChild>
                <Card
                  className="p-4 sm:p-6 hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => setFreezerModalOpen(true)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Use streak freezer. You have ${freezerCount} available`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      setFreezerModalOpen(true);
                    }
                  }}
                >
                  <div className="flex flex-col items-center gap-3 sm:gap-4">
                    <div className="text-5xl sm:text-6xl font-bold">
                      ❄️
                      <span className="text-2xl sm:text-3xl font-bold tabular-nums">
                        x{freezerCount}
                      </span>
                    </div>
                    <p className="text-center font-semibold text-sm sm:text-base">
                      Streak Freezer
                    </p>
                  </div>
                </Card>
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-sm">1 Freezer = 1 missed day protection</p>
              </TooltipContent>
            </Tooltip>

            <Card className="p-4 sm:p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col items-center gap-3 sm:gap-4">
                <div className="text-5xl sm:text-6xl font-bold">
                  🌀
                  <span className="text-2xl sm:text-3xl font-bold tabular-nums">
                    x{tokensAvailable.toLocaleString()}
                  </span>
                </div>
                <p className="text-center font-semibold text-sm sm:text-base">
                  $CULTD Tokens
                </p>
              </div>
            </Card>

            {inventoryData?.data?.specialRewards &&
              inventoryData.data.specialRewards.length > 0 && (
                <>
                  <h3 className="text-base sm:text-lg font-semibold">
                    Achieved Special Rewards
                  </h3>
                  {inventoryData.data.specialRewards.map((reward, index) => (
                    <Card
                      key={index}
                      className="p-4 sm:p-6 hover:shadow-lg transition-shadow"
                    >
                      <div className="flex flex-col items-center gap-3 sm:gap-4">
                        <div className="text-5xl sm:text-6xl">🎁</div>
                        <p className="text-center font-semibold text-sm sm:text-base">
                          {formatRewardText(reward.reward)}
                        </p>
                      </div>
                    </Card>
                  ))}
                </>
              )}
          </div>
        </div>
      </div>

      {/* Modals */}
      <StreakFreezerModal
        isOpen={freezerModalOpen}
        onClose={() => setFreezerModalOpen(false)}
        currentStreak={currentStreak}
        freezerCount={freezerCount}
        participationDays={streaksData?.data?.participationDays ?? []}
        freezerDays={streaksData?.data?.freezerDays ?? []}
      />

      {/* Milestone Modal - Hidden for now */}
      {/* <MilestoneChestModal
        isOpen={milestoneModalOpen}
        onClose={() => setMilestoneModalOpen(false)}
        achievedMilestones={achievedMilestones}
        upcomingMilestones={upcomingMilestones}
        currentStreak={currentStreak}
        onShareClick={handleMilestoneShare}
      /> */}

      <SocialCardModal
        isOpen={socialCardModalOpen}
        onClose={() => setSocialCardModalOpen(false)}
        type={socialCardType}
        streakDays={currentStreak}
        calendarDays={daysThisMonth}
        calendarStatus={calendarStatus}
      />

      {/* Leaderboard Section - Hidden for now */}
      {/* {leaderboardData?.data && (
        <div className="mt-8">
          <StreakLeaderboard
            topStreaks={leaderboardData.data.topStreaks}
            userRank={leaderboardData.data.userRank}
          />
        </div>
      )} */}
    </>
  );
}
