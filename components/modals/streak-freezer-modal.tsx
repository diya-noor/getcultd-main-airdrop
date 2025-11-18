"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar-date-picker";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { toast } from "sonner";
import { useUseFreezer } from "@/hooks/use-freezer";
import { CalendarIcon, ChevronDown } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";

interface StreakFreezerModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentStreak: number;
  freezerCount: number;
  participationDays?: string[]; // Days user already grinded
  freezerDays?: string[]; // Days where freezer was already used
}

export function StreakFreezerModal({
  isOpen,
  onClose,
  currentStreak,
  freezerCount,
  participationDays = [],
  freezerDays = [],
}: StreakFreezerModalProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const useFreezerMutation = useUseFreezer();

  // Helper function to format date in local timezone (avoid UTC timezone shift)
  const formatDateLocal = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const handleActivate = async () => {
    if (!selectedDate) {
      toast.error("Please select a date", {
        description: "Choose which day to apply the freezer to",
      });
      return;
    }

    if (freezerCount === 0) {
      toast.error("No freezers available", {
        description: "Earn more freezers by reaching milestones",
      });
      return;
    }

    const dateStr = formatDateLocal(selectedDate);

    try {
      await useFreezerMutation.mutateAsync({
        useOnDate: dateStr,
      });

      toast.success("🧊 Freezer Activated!", {
        description: `Your streak is protected for ${dateStr}`,
      });

      setSelectedDate(undefined);
      onClose();
    } catch (error) {
      toast.error("Failed to activate freezer", {
        description:
          error instanceof Error ? error.message : "Please try again later",
      });
    }
  };

  const handleClose = () => {
    if (!useFreezerMutation.isPending) {
      setSelectedDate(undefined);
      onClose();
    }
  };

  // Calculate eligible days for freezer use
  const participationSet = new Set(participationDays);
  const freezerSet = new Set(freezerDays);

  // Check if a date is eligible for freezer
  const isDateEligible = (date: Date) => {
    const dateStr = formatDateLocal(date);

    // Check if date is today or in the future
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const checkDate = new Date(date);
    checkDate.setHours(0, 0, 0, 0);

    const isTodayOrFuture = checkDate >= today;

    // Can't use freezer on days you already grinded or already have a freezer
    // Can only use on today or future dates
    return (
      isTodayOrFuture &&
      !participationSet.has(dateStr) &&
      !freezerSet.has(dateStr)
    );
  };

  // Calculate eligible dates count for display
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const oneYearAgo = new Date(today);
  oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
  const oneMonthAhead = new Date(today);
  oneMonthAhead.setMonth(oneMonthAhead.getMonth() + 1);

  let eligibleDatesCount = 0;
  const current = new Date(oneYearAgo);
  while (current <= oneMonthAhead) {
    const dateStr = formatDateLocal(current);
    if (!participationSet.has(dateStr) && !freezerSet.has(dateStr)) {
      eligibleDatesCount++;
    }
    current.setDate(current.getDate() + 1);
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex justify-center mb-4">
            <div className="text-7xl">❄️</div>
          </div>
          <DialogTitle className="text-center text-2xl">
            Activate Streak Freezer
          </DialogTitle>
          <DialogDescription className="text-center pt-2">
            Select today or a future day to protect your {currentStreak}-day
            streak
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <span className="text-xs sm:text-sm font-medium">
                Current Streak
              </span>
              <span className="text-xl sm:text-2xl font-bold text-custom-purple">
                {currentStreak}
                <span className="text-xs sm:text-sm font-normal text-muted-foreground ml-1">
                  days
                </span>
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <span className="text-xs sm:text-sm font-medium">
                Freezers Left
              </span>
              <span className="text-xl sm:text-2xl font-bold">
                {freezerCount}
                <span className="text-xs sm:text-sm font-normal text-muted-foreground ml-1">
                  ❄️
                </span>
              </span>
            </div>
          </div>

          {freezerCount === 0 ? (
            <div className="space-y-2 p-4 rounded-lg bg-red-500/10 border border-red-500/20">
              <p className="text-sm font-medium text-red-600 dark:text-red-400">
                ❌ No Freezers Available
              </p>
              <p className="text-xs text-muted-foreground">
                Reach streak milestones to earn more freezers!
              </p>
            </div>
          ) : eligibleDatesCount === 0 ? (
            <div className="space-y-2 p-4 rounded-lg bg-green-500/10 border border-green-500/20">
              <p className="text-sm font-medium text-green-600 dark:text-green-400">
                ✅ All Days Protected
              </p>
              <p className="text-xs text-muted-foreground">
                All recent days are either grinded or already have freezers!
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-2 p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  📅 Select Day to Protect
                </p>
                <p className="text-xs text-muted-foreground">
                  Use for today or future days to protect your streak.
                  Can&apos;t use on days you already grinded or past dates.
                </p>
              </div>

              <div className="space-y-2">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={`w-full justify-between font-normal ${!selectedDate ? "text-muted-foreground" : ""}`}
                      aria-label="Pick a date to apply freezer"
                    >
                      <div className="flex items-center">
                        <CalendarIcon className="h-4 w-4" />
                        {selectedDate
                          ? selectedDate.toLocaleDateString("en-US", {
                              weekday: "short",
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })
                          : "Pick a day to protect"}
                      </div>
                      <ChevronDown className="h-4 w-4 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent
                    className="w-auto p-0 bg-[#0a0a0a] border-zinc-800"
                    align="center"
                    side="bottom"
                  >
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={(date) => {
                        const today = new Date();
                        today.setHours(0, 0, 0, 0);
                        const checkDate = new Date(date);
                        checkDate.setHours(0, 0, 0, 0);
                        // Disable all days before today
                        return checkDate < today || !isDateEligible(date);
                      }}
                      initialFocus
                      className="rounded-md bg-[#0a0a0a] text-white [&_.rdp-day]:text-white [&_.rdp-weekday]:text-zinc-400 [&_button[data-selected-single='true']]:text-black [&_button[data-selected-single='true']]:font-semibold"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {selectedDate && (
                <div className="p-3 rounded-lg bg-custom-purple/10 border border-custom-purple/20">
                  <p className="text-sm font-medium text-center">
                    ✓ Selected:{" "}
                    {selectedDate.toLocaleDateString("en-US", {
                      weekday: "long",
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
              )}
            </>
          )}

          <div className="space-y-2 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
            <p className="text-xs font-medium text-yellow-600 dark:text-yellow-400">
              ⚠️ Important Notes
            </p>
            <ul className="text-xs text-muted-foreground space-y-1 pl-4">
              <li>• One freezer protects one missed day</li>
              <li>• Cannot be undone once applied</li>
              <li>• Keep grinding to maintain your streak!</li>
            </ul>
          </div>
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button
            variant="outline"
            onClick={handleClose}
            className="w-full sm:w-auto"
            disabled={useFreezerMutation.isPending}
            aria-label="Cancel freezer activation"
          >
            Cancel
          </Button>
          <Button
            onClick={handleActivate}
            disabled={
              useFreezerMutation.isPending ||
              freezerCount === 0 ||
              !selectedDate ||
              eligibleDatesCount === 0
            }
            className="w-full sm:w-auto bg-custom-purple text-white hover:bg-custom-purple/90 disabled:opacity-50"
            aria-label="Activate streak freezer"
          >
            {useFreezerMutation.isPending ? (
              <>
                <Spinner className="w-4 h-4" />
                Activating...
              </>
            ) : (
              "Activate Freezer"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
