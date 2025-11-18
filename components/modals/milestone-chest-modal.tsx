"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";
import { getRewardIcon, formatStreakNumber } from "@/lib/utils/streak-helpers";
import { formatRewardText } from "@/lib/utils/format-reward-text";
import { Lock, Unlock, Check } from "lucide-react";
import type { StreakMilestone } from "@/app/types";

interface MilestoneChestModalProps {
  isOpen: boolean;
  onClose: () => void;
  achievedMilestones: StreakMilestone[];
  upcomingMilestones: StreakMilestone[];
  currentStreak: number;
  onShareClick?: () => void;
}

export function MilestoneChestModal({
  isOpen,
  onClose,
  achievedMilestones,
  upcomingMilestones,
  currentStreak,
  onShareClick,
}: MilestoneChestModalProps) {
  const [selectedTab, setSelectedTab] = useState<"achieved" | "upcoming">(
    achievedMilestones.length > 0 ? "achieved" : "upcoming",
  );

  const handleShare = () => {
    onShareClick?.();
  };

  const allMilestones = [...achievedMilestones, ...upcomingMilestones].sort(
    (a, b) => a.dayCount - b.dayCount,
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex justify-center mb-2">
            <div className="text-7xl">🎯</div>
          </div>
          <DialogTitle className="text-center text-2xl sm:text-3xl">
            Streak Milestones
          </DialogTitle>
          <DialogDescription className="text-center pt-2 text-sm sm:text-base">
            Track your progress and unlock rewards at {currentStreak} days
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Tab Selector */}
          <div className="flex gap-2 p-1 bg-muted rounded-lg">
            <button
              onClick={() => setSelectedTab("achieved")}
              className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedTab === "achieved"
                  ? "bg-custom-purple text-white"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              aria-label="View achieved milestones"
            >
              Achieved ({achievedMilestones.length})
            </button>
            <button
              onClick={() => setSelectedTab("upcoming")}
              className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedTab === "upcoming"
                  ? "bg-custom-purple text-white"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              aria-label="View upcoming milestones"
            >
              Upcoming ({upcomingMilestones.length})
            </button>
          </div>

          {/* Milestones List */}
          <ScrollArea className="h-[400px] pr-4">
            <div className="space-y-3">
              {selectedTab === "achieved" ? (
                achievedMilestones.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">🎯</div>
                    <p className="text-lg font-medium">No Milestones Yet</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Keep grinding to reach your first milestone!
                    </p>
                  </div>
                ) : (
                  achievedMilestones.map((milestone) => (
                    <Card
                      key={milestone.dayCount}
                      className="p-4 bg-gradient-to-br from-green-500/10 to-green-500/5 border-green-500/30"
                    >
                      <div className="flex items-start gap-4">
                        <div className="shrink-0">
                          <Check className="w-8 h-8 text-green-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <h3 className="text-lg font-bold truncate">
                              {milestone.dayCount} Day Milestone
                            </h3>
                            <span className="text-xs bg-green-500/20 text-green-600 px-2 py-1 rounded-full shrink-0">
                              Unlocked
                            </span>
                          </div>
                          <p className="text-sm font-medium mb-2 break-words">
                            {formatRewardText(milestone.reward)}
                          </p>
                          {milestone.achievedOn && (
                            <p className="text-xs text-muted-foreground">
                              Achieved on{" "}
                              {new Date(
                                milestone.achievedOn,
                              ).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                      </div>
                    </Card>
                  ))
                )
              ) : upcomingMilestones.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🏆</div>
                  <p className="text-lg font-medium">
                    All Milestones Completed!
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    You&apos;ve reached every milestone. Amazing work!
                  </p>
                </div>
              ) : (
                upcomingMilestones.map((milestone) => {
                  const daysToGo = milestone.dayCount - currentStreak;
                  const progress = (currentStreak / milestone.dayCount) * 100;

                  return (
                    <Card
                      key={milestone.dayCount}
                      className="p-4 bg-muted/50 border-border"
                    >
                      <div className="flex items-start gap-4">
                        <div className="shrink-0">
                          <Lock className="w-8 h-8 text-muted-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <h3 className="text-lg font-bold truncate">
                              {milestone.dayCount} Day Milestone
                            </h3>
                            <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full shrink-0">
                              Locked
                            </span>
                          </div>
                          <p className="text-sm font-medium mb-2 break-words">
                            {formatRewardText(milestone.reward)}
                          </p>
                          <div className="space-y-2">
                            <div className="flex justify-between text-xs">
                              <span className="text-muted-foreground">
                                {daysToGo} days to go
                              </span>
                              <span className="font-medium">
                                {Math.min(progress, 100).toFixed(0)}%
                              </span>
                            </div>
                            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                              <div
                                className="h-full bg-custom-purple transition-all duration-300"
                                style={{ width: `${Math.min(progress, 100)}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  );
                })
              )}
            </div>
          </ScrollArea>

          {/* Share Button */}
          {achievedMilestones.length > 0 && (
            <Button
              onClick={handleShare}
              className="w-full bg-custom-purple hover:bg-custom-purple/90 text-white"
              aria-label="Share your milestones"
            >
              Share Achievement 🎉
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
